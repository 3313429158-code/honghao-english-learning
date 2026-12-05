"""Rebuild source-backed study packs. Run from the repository root."""
import html, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / 'honghao' / 'study-desk' / 'study-data'
OUT.mkdir(exist_ok=True)
def read(p):
    subject = 'math' if p.startswith('geometry-weekend-20261130/') else 'english'
    return (ROOT / 'honghao' / subject / p).read_text(encoding='utf-8')
def js_json(p, prefix): return json.JSONDecoder().raw_decode(read(p).split(prefix, 1)[1])[0]
def plain(s):
    s = re.sub(r'<span class=["\']frac["\']><span>(.*?)</span><span>(.*?)</span></span>', r'(\1)/(\2)', s)
    s = re.sub(r'<br\s*/?>|</(?:div|p)>', '\n', s)
    return html.unescape(re.sub('<[^>]+>', '', s)).strip()
def dump(name, value): (OUT / name).write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
def record(id, subject, topic, source, number, stem, answer, explanation, variant, **extra):
    return dict(id=id,subject=subject,topic=topic,source=source,originalNumber=str(number),question=plain(stem),answer=plain(answer),explanation=plain(explanation),variant=variant,**extra)

geo = js_json('geometry-weekend-20261130/index.html', 'const questions=')
alg = js_json('geometry-weekend-20261130/index.html', 'const algebraQuestions=')
assert len(geo)==10 and len(alg)==27
geometry_variants = [
 ['在直角三角形ABC中，∠C=90°，D是斜边AB中点，AB=14。求CD。','7','①CD是斜边上的中线。②直角三角形斜边中线等于斜边一半。③CD=14÷2=7。'],
 ['在等腰三角形ABC中，AB=AC=12，AD垂直BC，E是AB中点。求DE与AC的位置关系和DE长。','DE∥AC，DE=6','①等腰三角形底边上的高也是中线，D是BC中点。②DE连接两个中点，是中位线。③DE∥AC，DE=AC/2=6。'],
 ['菱形ABCD的∠A=30°，对角线AC平分∠A。求∠BAC及∠ABC。','15°，150°','①菱形的对角线平分一组对角，∠BAC=30°/2=15°。②邻角互补，∠ABC=180°−30°=150°。'],
 ['正方形ABCD边长6，E在BC上且BE=2，F在CD上且DF=2。证明AE=AF。','AE=AF','①∠ABE=∠ADF=90°。②AB=AD=6，BE=DF=2。③由SAS，△ABE≌△ADF，对应边AE=AF。'],
 ['△ABC与△DEF相似，对应点为A↔D、B↔E、C↔F，AB=4，DE=6，BC=8。求EF。','12','①写对应边比例AB/DE=BC/EF。②4/6=8/EF。③交叉相乘，EF=12。'],
 ['AB=AC，D是BC中点。证明△ABD≌△ACD，并推出AD⊥BC。','两三角形全等，AD⊥BC','①AB=AC、BD=CD、AD公共，由SSS全等。②∠BDA=∠CDA，二角互补且相等，所以各90°。'],
 ['两个直角三角形的斜边都为13，一条对应直角边都为5。证明两三角形全等，求另一条直角边。','由HL全等，另一边为12','①斜边和一条直角边对应相等，满足HL。②勾股定理得另一边平方=13²−5²=144，取正根12。'],
 ['平行四边形ABCD中，E是AB中点，延长DE交CB延长线于F。证明△DAE≌△FBE。','△DAE≌△FBE','①AD∥BF，且AE、BE共线，所以∠DAE=∠FBE。②∠DEA=∠FEB为对顶角。③AE=BE，由ASA全等。'],
 ['矩形ABCD中，E在AB上，DE⊥EC。说明△ADE与△BEC相似。','△ADE∽△BEC','①∠DAE=∠EBC=90°。②DE⊥EC且AD⊥BE，两对垂线夹角相等，∠ADE=∠BEC。③由AA相似，对应为A↔B、D↔E、E↔C。'],
 ['∠BAC=∠DAE=90°，AB=AC，AD=AE；D在∠BAC内部，E在∠BAC外部，按从AB向AC方向旋转90°时B对应C、D对应E。证明BD=CE。','BD=CE','①绕A同向旋转90°，由AB=AC使B到C，由AD=AE使D到E。②线段BD对应CE。③旋转保持长度，故BD=CE。这就是同向手拉手模型，须核对位置和旋转方向。']
]
def algebra_variant(q,i):
    k=q['kind']; n=i+3
    if k=='参数判定': return [f'x²+mx+{n*n}是完全平方式，求m。',f'm=±{2*n}',f'①末项={n}²。②(x±{n})²=x²±{2*n}x+{n*n}。③比较系数，m=±{2*n}。']
    if k=='三项式展开': return ['展开(a−2b+c)²。','a²+4b²+c²−4ab+2ac−4bc','①三项分别平方。②交叉项是2a(−2b)、2ac、2(−2b)c。③合并得到结果，负号随项带入。']
    if k=='分组与整体': return [f'用平方差计算({n}+1)({n}−1)。',str(n*n-1),f'①以{n}为相同整体。②(a+b)(a−b)=a²−b²。③结果={n}²−1={n*n-1}。']
    if k=='化简求值': return [f'先化简(x+{n})²−(x−{n})²，再代入x=−2。',str(-8*n),f'①两平方相减，x²与{n*n}抵消。②中间项相加，得{4*n}x。③代入−2，得{-8*n}。']
    if k=='知二求三': return [f'a+b={n}，ab=2，求a²+b²。',str(n*n-4),f'①(a+b)²=a²+b²+2ab。②a²+b²=(a+b)²−2ab。③代入得{n*n}−4={n*n-4}。']
    if k in ['倒数型','先变形再求值']: return [f'x≠0且x+1/x={n}，求x²+1/x²和x⁴+1/x⁴。',f'{n*n-2}；{(n*n-2)**2-2}',f'①两边平方，x²+2+1/x²={n*n}。②二次倒数和={n*n-2}。③再平方须再减交叉项2，四次和={(n*n-2)**2-2}。']
    if k=='隐含条件换元': return [f'u−v={n}，uv=2，求u²+v²。',str(n*n+4),f'①将目标改写为(u−v)²+2uv。②两个整体均已知。③结果={n*n}+4={n*n+4}，无需分别求u、v。']
    if k=='配方求值': return [f'(a−{n})²+(b+2)²=0，求a+b。',str(n-2),f'①实数平方都非负。②和为0使每项为0，a={n}，b=−2。③a+b={n-2}。']
    if k=='比较大小': return [f'X=a²+{2*n}a+{n*n+1}，Y=0，比较X、Y。','X>Y',f'①X−Y=(a+{n})²+1。②平方非负，差≥1>0。③故X>Y，等号不能成立。']
    return [f'x²+{2*n}x+c的最小值为−3，求c。',str(n*n-3),f'①配方为(x+{n})²+c−{n*n}。②x=−{n}时取得最小值c−{n*n}。③令其等于−3，得c={n*n-3}。']

math=[]
for q,v in zip(geo,geometry_variants):
    if q['id']==6: q['tag']='全等 · SAS'
    if q['id']==7: q['tag']='全等 · 翻折 · HL'
    if q['id']==10: q['tag']='手拉手模型 · 旋转90° · 中位线'
    if '中位线' in q['tag']: q['knowledge']+=' 三角形中位线'
    math.append(record(f'math-geo-20261130-{q["id"]}','math',q['tag'],'11月30日几何作业讲评',q['id'],q['stem']+'\n'+'\n'.join(q['asks'])+'\n'+q.get('positionNote',''),q['answer'],'\n\n'.join(str(i+1)+'. '+s['title']+'\n'+s['body']+'\n依据：'+s['why'] for i,s in enumerate(q['steps']))+'\n易错点：'+q['pitfall'],v,sourceUrl='geometry-weekend-20261130/index.html',sourceDetail=q['source'],figures=q['figures'],keywords=[q['tag'],q.get('knowledge',''), '辅助线']))
for i,q in enumerate(alg):
    if q['kind'] in ['倒数型','先变形再求值']: q['title']+=' · 倒数式变形'
    math.append(record('math-algebra-20261130-'+q['id'],'math',{'6':'完全平方公式','7':'完全平方公式应用','8':'配方法'}[q['topic']]+' · '+q['kind'],'11月30日完全平方作业',q['id'],q['stem']+'\n'+'\n'.join(q.get('options',[])),q['answer'],'\n\n'.join(str(j+1)+'. '+s['title']+'\n'+s['body']+'\n依据：'+s['why'] for j,s in enumerate(q['steps']))+'\n易错点：'+q['pitfall'],algebra_variant(q,i),sourceUrl='geometry-weekend-20261130/index.html',sourceDetail=q['source'],keywords=[q['kind'],q['title']]))

english=[]; canon={}
papers=json.loads(re.search(r'<script[^>]+id="exam-data"[^>]*>([\s\S]*?)</script>',read('english-exams-2022-2026/index.html'))[1])
def eng_variant(topic,i=0):
    # Authored transfer exercises, explicitly separate from the classroom source.
    if '上下文特指' in topic: return ['I saw a company near my home. ___ company makes toys.','The','①第一次用a company介绍。②第二次指前面同一家，要用定冠词the。③本空在句首，The首字母大写。']
    if '乐器' in topic: return ['She plays ___ violin after school.','the','①violin是乐器名。②play表示演奏乐器时，乐器前通常加the。③填回the violin核对搭配。']
    if '宾语从句' in topic: return ['Tell me ___ makes you happy.','what','①从句makes you happy缺主语。②需要表示“什么”的连接词作主语。③what同时引导宾语从句并作主语；where不能作主语。']
    if '让步' in topic: return ['___ he was tired, he kept working.','Although / Though','①前文疲惫与继续工作存在让步关系。②although/though引导让步从句，不与but连用。③本空位于句首，首字母大写。']
    if '形容词变名词' in topic: return ['We understand the ___ (important) of reading.','importance','①the后与of reading前需要名词。②important是形容词，变为名词importance。③the importance of意为“……的重要性”。']
    if '非谓语' in topic: return ['The funny story made us ___ (laugh).','laugh','①make sb do sth中，宾语补足语用不带to的不定式。②提示词laugh使用原形。③不能套用make sb to do。']
    if '情态动词被动' in topic: return ['This paper can ___ (recycle).','be recycled','①paper是被回收，使用被动语态。②情态动词后是be+过去分词。③recycle的过去分词recycled，得到be recycled。']
    if '现在完成时' in topic: return ['She ___ (live) here since 2021.','has lived','①since 2021说明从过去持续到现在。②用现在完成时has/have+过去分词。③She是第三人称单数，填has lived。']
    if '形容词' in topic and '副词' not in topic and '比较' not in topic: return ['The story is ___ (interest), and we all enjoy it.','interesting','①is后需要形容词作表语。②主语story表示事物本身使人感兴趣，用interesting。③interested描述人的感受，不能替代本句的interesting。']
    if '数词' in topic or 'number' in topic: return ['The ___ (five) room is the art room.','fifth','①the后表示顺序。②five变序数词fifth，ve改f再加th。③核对所填词修饰room。']
    if '冠词' in topic or topic=='det': return ['She gave me ___ invitation card.','an','①card是单数可数名词，首次提及。②invitation以元音音素开头。③填an。']
    if '介词' in topic or topic=='prep': return ['He is interested ___ building bridges.','in','①识别be interested in搭配。②介词后接building，符合in+doing。③填in。']
    if '连接' in topic or topic=='link': return ['She can not only sing ___ also dance.','but','①定位not only与also。②对应结构为not only… but also…。③只补缺少的but，不重复also。']
    if '代词' in topic: return ['She taught ___ (she) to swim.','herself','①主语She与宾语指同一人。②teach oneself表示自学。③she的反身代词为herself。']
    if '复数' in topic or '名词' in topic: return ['He is one of the best ___ (player) on the team.','players','①one of表示一个群体中的一个。②of后的可数名词应为复数。③player规则加s。']
    if '被动' in topic: return ['The bridge ___ (build) in 2020.','was built','①bridge与build是被动关系。②in 2020使用一般过去时。③单数主语用was，build的过去分词为built。']
    if '副词' in topic or '动作' in topic: return ['The audience welcomed her ___ (warm).','warmly','①空格修饰动词welcomed。②使用副词形式。③warm加ly得warmly。']
    if '比较' in topic: return ['This road is ___ (wide) than that one.','wider','①than提示比较级。②wide以不发音e结尾，直接加r。③填wider。']
    return ['She has lived here ___ 2021.','since','①has lived为现在完成时。②2021是过去时间起点。③用since连接时间起点，表示从那时持续到现在。']
for paper in papers:
    for m in paper['modules']:
        if m['kind']!='grammar': continue
        passage='\n\n'.join(m['paragraphs'])
        for q in m['questions']:
            topic='语法填空'
            for word in ['序数词','冠词','介词','连接词','反身代词','名词复数','副词','形容词','被动','现在完成时']:
                if word in q['explanation']: topic=word; break
            r=record(f'english-sz{paper["year"]}-{q["n"]}','english',topic,f'{paper["year"]}深圳英语·仓库讲评',q['n'],passage+'\n\n【本题】'+q['stem'],q['answer'],'①通读全文，定位第'+str(q['n'])+'空。\n②'+q['explanation']+'\n③填回完整语篇，核对时态、词形与上下文。',eng_variant(topic),sourceUrl='english-exams-2022-2026/index.html',sourceDetail=m.get('sourceNote',''),passageTitle=m['title'])
            english.append(r);canon[(paper['year'],q['n'])]=r
for path in ['grammar-flow-lab/data.js','grammar-flow-lab/no-hint/data.js']:
    data=js_json(path,'window.GRAMMAR_DATA=')
    for q in data['questions']:
        src=data['sources'][q['source']];year=int(re.search(r'20\d{2}',src['title'])[0]); num=int(re.search(r'\d+',q['number'])[0]); num=num+35 if year==2024 and num<15 else num
        existing=canon.get((year,num))
        if existing:
            existing['explanation']+='\n课堂拆解：\n'+'\n'.join(str(i+1)+'. '+s['title']+'：'+s['explain'] for i,s in enumerate(q['steps']))
            existing['topic']=q['tag'];existing['variant']=eng_variant(q['tag']);existing.setdefault('classroomSources',[]).append(path)
            continue
        r=record(f'english-sz{year}-{num}','english',q['tag'],src['title']+'·课堂摘句',num,q.get('context','')+'\n'+q['stem'].replace('{{blank}}','_____')+('（提示词：'+q['prompt']+'）' if q['prompt'] else ''),' / '.join(q['answers']),'\n'.join(str(i+1)+'. '+s['title']+'：'+s['explain'] for i,s in enumerate(q['steps'])),eng_variant(q['tag']),sourceUrl=path,sourceDetail='仓库仅有该题摘句，完整原卷语篇待补。')
        english.append(r);canon[(year,num)]=r
review=js_json('grammar-flow-lab/no-hint/review-20261127/data.js','window.REVIEW_1127=')
branches={'prep':'介词搭配','det':'冠词','number':'序数词','link':'连接词'}
for q in review:
    if q['source']:
        year=int(re.search(r'20\d{2}',q['source']['title'])[0]);num=int(re.search(r'\d+',q['source']['number'])[0])
        if (year,num) in canon:
            canon[(year,num)].setdefault('classroomSources',[]).append('11月27日 '+q['title']);continue
    topic=branches.get(q['branch'],q['branch'])
    english.append(record('english-review1127-'+q['id'],'english',topic,'11月27日语法课堂回测',q['title'],q['stem'].replace('{{blank}}','_____'),' / '.join(q['answers']),'①找线索：'+q['clue']+'\n②应用规则：'+q['rule']+'\n③回填核对：'+q['trap'],eng_variant(topic),sourceUrl='grammar-flow-lab/no-hint/review-20261127/index.html'))
# Read the complete mixed classroom passage and all five blanks from its original JS.
extras=read('grammar-flow-lab/no-hint/review-20261127/classroom-extras.js')
passage=re.search(r"window.REVIEW_PASSAGE='([^']+)';",extras)[1]
mixed=[('by','介词搭配','by+交通工具，bus前没有冠词。'),('an','冠词','information card中心词card可数单数，information以元音音素开头。'),('but','连接词','not only… but also…，只填but。'),('but / yet / while / whereas','连接词','两人意愿不同，表示转折或对照，接受这些合理答案。'),('third','序数词','前面两间参观完，接着是第三间，three变third。')]
for i,(answer,topic,rule) in enumerate(mixed,1):
    english.append(record(f'english-review1127-m{i}','english',topic,'11月27日语法课堂完整短文','短文'+str(i),passage+'\n\n【本题】填写[[m'+str(i)+']]。',answer,'①通读完整参观博物馆语篇。\n②定位第'+str(i)+'空：'+rule+'\n③填回原文核对搭配、结构与上下文。',eng_variant(topic),sourceUrl='grammar-flow-lab/no-hint/review-20261127/index.html',passageTitle='Science museum visit'))
for subject,records in [('math',math),('english',english)]:
    assert len({q['id'] for q in records})==len(records)
    for q in records:
        for f,limit in [('question',2500),('answer',300),('explanation',4000),('source',80),('topic',42)]:
            assert len(q[f])<=limit,(q['id'],f,len(q[f]))
    dump(subject+'.json',dict(app='honghao-study-bank',version=1,subject=subject,questions=records))
names={'chinese':'语文','math':'数学','english':'英语','physics':'物理','chemistry':'化学','biology':'生物','history':'历史','geography':'地理'}
manifest=[]
for subject,name in names.items():
    records=math if subject=='math' else english if subject=='english' else []
    if not records: dump(subject+'.json',dict(app='honghao-study-bank',version=1,subject=subject,questions=[]))
    manifest.append(dict(subject=subject,name=name,count=len(records),url='study-data/'+subject+'.json',status='已整理' if records else '待补资料',missing=[] if records else ['课堂网页、原作业题干及图形、教师答案与讲评']))
dump('manifest.json',manifest)
print(json.dumps({x['name']:x['count'] for x in manifest},ensure_ascii=False))
