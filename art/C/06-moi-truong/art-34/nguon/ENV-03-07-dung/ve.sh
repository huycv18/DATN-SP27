. ./chung.sh
NEN='#4A5478'; BONG='#3E446A'; TOI='#2A2E4E'; SANG='#7F92BC'; NETT='#222845'; NET='#0A0D22'
tau(){ mau vo-nen $NEN; mau vo-bong $BONG; mau vo-toi $TOI; mau mep-sang $SANG; mau net-trong $NETT; mau net-ngoai $NET; }
moi ENV-03_top_a 864 864; tau
bp vo
lop mau; ve nen "M-20 -20H884V884H-20Z" vo-nen
lop bong; ve long-lom "M-20 262H300L372 334H690L762 262H884V636H-20Z" vo-bong
lop net; ve duong-1 "M-20 262H300L372 334H690L762 262H884" - net-trong 3; ve duong-2 "M-20 636H884" - net-trong 3; ve duong-3 "M500 636V884M500 -20V334" - net-trong 3
bp nap
lop mau; ve nen "M176 372H272L290 390V440H194L176 422Z" vo-nen
lop bong; ve bong "M176 422L194 440H290V427H200L182 409H176Z" vo-toi
lop net; ve vien "M176 372H272L290 390V440H194L176 422Z" - net-trong 3
xong
moi ENV-03_side_a 864 540; tau
bp vo
lop mau; ve nen "M-20 -20H884V560H-20Z" vo-nen
lop bong; ve duoi "M-20 176H330L372 218H600L642 176H884V560H-20Z" vo-bong
lop sang; ve mep-tren "M-20 -20H884V12H-20Z" mep-sang
lop net; ve duong-1 "M-20 176H330L372 218H600L642 176H884" - net-trong 3; ve duong-2 "M214 12V176" - net-trong 3; ve duong-3 "M742 176V560" - net-trong 3
bp khe
lop mau; ve khe "M446 92H526L538 104V122H458L446 110Z" vo-toi
xong
moi ENV-07_a 928 972; mau da-nen '#4A4768'; mau da-bong '#34334F'; mau mep-sang '#8A8DB6'; mau net-trong '#23223D'; mau net-ngoai $NET
VIEN="M28 737L181 891L409 957L648 933L828 827L907 687L890 556L858 470L820 352L716 176L560 88L352 112L214 226L166 352L78 436L38 540L24 610Z"
bp da
lop mau; ve nen "$VIEN" da-nen
lop bong; ve bong "M716 176L664 322L452 408L528 622L440 806L196 752L28 737L181 891L409 957L648 933L828 827L907 687L890 556L858 470L820 352Z" da-bong
lop sang; ve mep-trai "M78 436L166 352L214 226L352 112L560 88L716 176L556 104L358 127L228 235L180 361Z" mep-sang
lop net; ve canh-tren "M214 226L268 346L452 408L664 322L716 176" - net-trong 3.5; ve song-giua "M452 408L528 622L440 806L409 957" - net-trong 3.5; ve canh-trai "M268 346L166 560L196 752" - net-trong 3.5; ve canh-phai "M664 322L742 590L828 827" - net-trong 3.5; ve vien-ngoai "$VIEN" - net-ngoai 5.5
xong
