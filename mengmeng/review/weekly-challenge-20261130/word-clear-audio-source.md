# Unit 4 消消乐发音与内容依据

本功能覆盖教材词表 p.95 的23个单词，并将词表短语 be late for school 放入词组练习。词组依据用户已核对的《外研版五上英语第四单元·知识清单黑白打印版》第4—5页，24行与26行中合并的表达拆成独立词组后共53条，每条去重。包括 go to bed early / get up early、learn to cook / learn to paint、keep moving / keep going 的分别练习。

23个单词、53条词组，每项分布在三个不同的学习日，共228次配对。周一至周三每天14个单词、32条词组；周四14个单词、31条词组；周五13个单词、32条词组。重复点击不增加复习次数。

## 合成朗读

- 引擎：Piper 1.8.0，英式英语 en_GB-vctk-medium，speaker p228。
- 模型来源：[Piper voices · VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium)。
- 声音语料：VCTK 0.92；[原语料及作者信息](https://datashare.ed.ac.uk/handle/10283/3443)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
- 此处音频为本网页使用该模型生成的合成朗读，经过单声道MP3编码和片段合并，非教材原配录音。
- 模型 SHA256：fc3d92d266b1a6c03af2a38215e0eee430ca7fb360f641d7c3dcb17c7670c0f3。
- length_scale 1.1，noise_scale 0.333，noise_w_scale 0.5。
- record 为名词“纪录”，使用显式首音节重音 /ˈrekɔːd/。各片段起止点来自生成PCM的实际长度，之间有静音间隔。
- word-clear-audio.js 包含全部76项片段边界，word-clear-voice.mp3 为同站点发音文件。音频失败时尝试设备英语朗读并提供可见提示。

## 记录与奖励

旧版词汇配对题保留在旧题导出中；新消消乐独立使用R3题号，不将旧版6项完成状态当作新词表已完成。错词记录保留具体误配，正常进度、独立回测和备份均接入原记录。

每个单词／词组任务完成整关只发一次答对钻石，维持五天原86颗基础奖励总量；五天完成额外20颗，50颗兑换一个拼豆。单个词的点击、音频播放与重复消除不额外发钻石。
