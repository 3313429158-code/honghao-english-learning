"""Synthetic test material only. No student data or textbook content."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
root=Path(__file__).resolve().parent/'fixtures'
root.mkdir(exist_ok=True)
pdfmetrics.registerFont(UnicodeCIDFont('STSong-Light'))
for name,outline in [('test-math.pdf',True),('test-scan.pdf',False)]:
 c=canvas.Canvas(str(root/name),pagesize=(595,842))
 c.setTitle('工作台流程测试资料（非正式教材）')
 for i,title in enumerate(['测试封面','三角形的中位线','完全平方公式'],1):
  c.setFont('STSong-Light',24);c.drawString(55,760,title)
  c.setFont('STSong-Light',16);c.drawString(55,715,'工作台流程测试资料，不属于正式教材。')
  c.drawString(55,680,'文件页码：'+str(i))
  if i==2:
   c.drawString(55,630,'连接三角形两边中点的线段，平行于第三边。')
   c.line(150,300,300,560);c.line(300,560,450,300);c.line(150,300,450,300);c.line(225,430,375,430)
   for label,x,y in [('A',295,575),('B',130,280),('C',455,280),('D',200,435),('E',385,435)]:c.drawString(x,y,label)
  if outline:c.bookmarkPage('p'+str(i));c.addOutlineEntry(title,'p'+str(i),0,False)
  c.showPage()
 c.save()
print('Generated two synthetic three-page PDFs')
