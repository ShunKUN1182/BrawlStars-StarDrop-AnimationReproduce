# BrawlStars-StarDrop-AnimationReproduce
ブロスタのスタードロップを再現する試みです。頑張ります。


各レアリティの出現率と色は以下の通り↓

RARE 確率50%
background: linear-gradient(to bottom right, #21ae22, #4cc842);
color: #6bf32e;

SUPER RARE 確率28%
background: linear-gradient(to bottom right, #0059f5, #0073fb);
color: #cae0fd;

EPIC 確率15%
background: linear-gradient(to bottom right, #a100ff, #d322fc);
color: #fec1ff;

MATHIC 確率5%
background: linear-gradient(to bottom right, #b30315, #d81917);
color: #ffdec8;

LEGENDARY 確率2%
background: linear-gradient(to bottom right, #feac02, #ffdb0c); */
color: #ffffab; */


タップした瞬間、star_bodyのbefore要素に対してtransform scale 1.8倍を与える。(一瞬だけ大きくなり、その後すぐまた戻る)