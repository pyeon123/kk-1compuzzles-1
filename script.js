const WORDS = [
  {eng:'bag', hangul:'가방', roman:'gabang', jamos:['ㄱ','ㅏ','ㅂ','ㅏ','ㅇ']},
  {eng:'milk', hangul:'우유', roman:'uyu', jamos:['ㅇ','ㅜ','ㅇ','ㅠ']},
  {eng:'car', hangul:'차', roman:'cha', jamos:['ㅊ','ㅏ']},
  {eng:'apple', hangul:'사과', roman:'sagwa', jamos:['ㅅ','ㅏ','ㄱ','ㅘ']},
  {eng:'house', hangul:'집', roman:'jip', jamos:['ㅈ','ㅣ','ㅂ']},
  {eng:'dog', hangul:'개', roman:'gae', jamos:['ㄱ', 'ㅐ']},
  {eng:'cat', hangul:'고양이', roman:'goyang-i', jamos:['ㄱ', 'ㅗ', 'ㅇ', 'ㅏ', 'ㅇ', 'ㅣ']},
  {eng:'rice', hangul:'밥', roman:'bap', jamos:['ㅂ', 'ㅏ', 'ㅂ']},
  {eng:'water', hangul:'물', roman:'mul', jamos:['ㅁ', 'ㅜ', 'ㄹ']},
  {eng:'bread', hangul:'빵', roman:'ppang', jamos:['ㅃ', 'ㅏ', 'ㅇ']},
  {eng:'meat', hangul:'고기', roman:'gogi', jamos:['ㄱ', 'ㅗ', 'ㄱ', 'ㅣ']},
  {eng:'book', hangul:'책', roman:'chaek', jamos:['ㅊ', 'ㅐ', 'ㄱ']},
  {eng:'school', hangul:'학교', roman:'hakgyo', jamos:['ㅎ', 'ㅏ', 'ㄱ', 'ㄱ', 'ㅛ']},
  {eng:'table', hangul:'탁자', roman:'takja', jamos:['ㅌ', 'ㅏ', 'ㄱ', 'ㅈ', 'ㅏ']},
  {eng:'chair', hangul:'의자', roman:'uija', jamos:['ㅇ', 'ㅢ', 'ㅈ', 'ㅏ']},
  {eng:'door', hangul:'문', roman:'mun', jamos:['ㅁ', 'ㅜ', 'ㄴ']},
  {eng:'window', hangul:'창문', roman:'changmun', jamos:['ㅊ', 'ㅏ', 'ㅇ', 'ㅁ', 'ㅜ', 'ㄴ']},
  {eng:'phone', hangul:'전화', roman:'jeonhwa', jamos:['ㅈ', 'ㅓ', 'ㄴ', 'ㅎ', 'ㅘ']},
  {eng:'computer', hangul:'컴퓨터', roman:'keompyuteo', jamos:['ㅋ', 'ㅓ', 'ㅁ', 'ㅍ', 'ㅠ', 'ㅌ', 'ㅓ']},
  {eng:'bed', hangul:'침대', roman:'chimdae', jamos:['ㅊ', 'ㅣ', 'ㅁ', 'ㄷ', 'ㅐ']},
  {eng:'pencil', hangul:'연필', roman:'yeonpil', jamos:['ㅇ', 'ㅕ', 'ㄴ', 'ㅍ', 'ㅣ', 'ㄹ']},
  {eng:'money', hangul:'돈', roman:'don', jamos:['ㄷ', 'ㅗ', 'ㄴ']},
  {eng:'name', hangul:'이름', roman:'ireum', jamos:['ㅇ', 'ㅣ', 'ㄹ', 'ㅡ', 'ㅁ']},
  {eng:'friend', hangul:'친구', roman:'chingu', jamos:['ㅊ', 'ㅣ', 'ㄴ', 'ㄱ', 'ㅜ']},
  {eng:'street', hangul:'길', roman:'gil', jamos:['ㄱ', 'ㅣ', 'ㄹ']},
  {eng:'park', hangul:'공원', roman:'gong-won', jamos:['ㄱ', 'ㅗ', 'ㅇ', 'ㅇ', 'ㅝ', 'ㄴ']},
  {eng:'bus', hangul:'버스', roman:'beoseu', jamos:['ㅂ', 'ㅓ', 'ㅅ', 'ㅡ']},
  {eng:'train', hangul:'기차', roman:'gicha', jamos:['ㄱ', 'ㅣ', 'ㅊ', 'ㅏ']},
  {eng:'father', hangul:'아빠', roman:'appa', jamos:['ㅇ', 'ㅏ', 'ㅃ', 'ㅏ']},
  {eng:'mother', hangul:'엄마', roman:'eomma', jamos:['ㅇ', 'ㅓ', 'ㅁ', 'ㅁ', 'ㅏ']},
  {eng:'older brother (male)', hangul:'형', roman:'hyeong', jamos:['ㅎ', 'ㅕ', 'ㅇ']},
  {eng:'older brother (female)', hangul:'오빠', roman:'oppa', jamos:['ㅇ', 'ㅗ', 'ㅃ', 'ㅏ']},
  {eng:'older sister (male)', hangul:'누나', roman:'nuna', jamos:['ㄴ', 'ㅜ', 'ㄴ', 'ㅏ']},
  {eng:'older sister (female)', hangul:'언니', roman:'eonni', jamos:['ㅇ', 'ㅓ', 'ㄴ', 'ㄴ', 'ㅣ']},
  {eng:'younger sibling', hangul:'동생', roman:'dongsaeng', jamos:['ㄷ', 'ㅗ', 'ㅇ', 'ㅅ', 'ㅐ', 'ㅇ']},
  {eng:'one', hangul:'하나', roman:'hana', jamos:['ㅎ', 'ㅏ', 'ㄴ', 'ㅏ']},
  {eng:'two', hangul:'둘', roman:'dul', jamos:['ㄷ', 'ㅜ', 'ㄹ']},
  {eng:'three', hangul:'셋', roman:'set', jamos:['ㅅ', 'ㅔ', 'ㅅ']},
  {eng:'four', hangul:'넷', roman:'net', jamos:['ㄴ', 'ㅔ', 'ㅅ']},
  {eng:'five', hangul:'다섯', roman:'daseot', jamos:['ㄷ', 'ㅏ', 'ㅅ', 'ㅓ', 'ㅅ']},
  {eng:'six', hangul:'여섯', roman:'yeoseot', jamos:['ㅇ', 'ㅕ', 'ㅅ', 'ㅓ', 'ㅅ']},
  {eng:'seven', hangul:'일곱', roman:'ilgop', jamos:['ㅇ', 'ㅣ', 'ㄹ', 'ㄱ', 'ㅗ', 'ㅂ']},
  {eng:'eight', hangul:'여덟', roman:'yeodeol', jamos:['ㅇ', 'ㅕ', 'ㄷ', 'ㅓ', 'ㄹ', 'ㅂ']},
  {eng:'nine', hangul:'아홉', roman:'ahop', jamos:['ㅇ', 'ㅏ', 'ㅎ', 'ㅗ', 'ㅂ']},
  {eng:'ten', hangul:'열', roman:'yeol', jamos:['ㅇ', 'ㅕ', 'ㄹ']},
  {eng:'eleven', hangul:'열하나', roman:'yeolhana', jamos:['ㅇ','ㅕ','ㄹ','ㅎ','ㅏ','ㄴ','ㅏ']},
  {eng:'twelve', hangul:'열둘', roman:'yeoldul', jamos:['ㅇ','ㅕ','ㄹ','ㄷ','ㅜ','ㄹ']},
  {eng:'twenty', hangul:'스물', roman:'seumul', jamos:['ㅅ','ㅡ','ㅁ','ㅜ','ㄹ']},
  {eng:'thirty', hangul:'서른', roman:'seoreun', jamos:['ㅅ','ㅓ','ㄹ','ㅡ','ㄴ']},
  {eng:'one hundred', hangul:'백', roman:'baek', jamos:['ㅂ','ㅐ','ㄱ']},
  {eng:'red', hangul:'빨강', roman:'ppal-gang', jamos:['ㅃ','ㅏ','ㄹ','ㄱ','ㅏ','ㅇ']},
  {eng:'blue', hangul:'파랑', roman:'parang', jamos:['ㅍ','ㅏ','ㄹ','ㅏ','ㅇ']},
  {eng:'yellow', hangul:'노랑', roman:'norang', jamos:['ㄴ','ㅗ','ㄹ','ㅏ','ㅇ']},
  {eng:'green', hangul:'초록', roman:'chorok', jamos:['ㅊ','ㅗ','ㄹ','ㅗ','ㄱ']},
  {eng:'white', hangul:'하양', roman:'hayang', jamos:['ㅎ','ㅏ','ㅇ','ㅏ','ㅇ']},
  {eng:'black', hangul:'검정', roman:'geomjeong', jamos:['ㄱ','ㅓ','ㅁ','ㅈ','ㅓ','ㅇ']},
  {eng:'eye', hangul:'눈', roman:'nun', jamos:['ㄴ','ㅜ','ㄴ']},
  {eng:'nose', hangul:'코', roman:'ko', jamos:['ㅋ','ㅗ']},
  {eng:'mouth', hangul:'입', roman:'ip', jamos:['ㅇ','ㅣ','ㅂ']},
  {eng:'hand', hangul:'손', roman:'son', jamos:['ㅅ','ㅗ','ㄴ']},
  {eng:'foot', hangul:'발', roman:'bal', jamos:['ㅂ','ㅏ','ㄹ']},
  {eng:'head', hangul:'머리', roman:'meori', jamos:['ㅁ','ㅓ','ㄹ','ㅣ']},
  {eng:'hair', hangul:'머리카락', roman:'meorikarak', jamos:['ㅁ','ㅓ','ㄹ','ㅣ','ㅋ','ㅏ','ㄹ','ㅏ','ㄱ']},
  {eng:'grandfather', hangul:'할아버지', roman:'harabeoji', jamos:['ㅎ','ㅏ','ㄹ','ㅇ','ㅏ','ㅂ','ㅓ','ㅈ','ㅣ']},
  {eng:'grandmother', hangul:'할머니', roman:'halmeoni', jamos:['ㅎ','ㅏ','ㄹ','ㅁ','ㅓ','ㄴ','ㅣ']},
  {eng:'husband', hangul:'남편', roman:'nampyeon', jamos:['ㄴ','ㅏ','ㅁ','ㅍ','ㅕ','ㄴ']},
  {eng:'wife', hangul:'아내', roman:'anae', jamos:['ㅇ','ㅏ','ㄴ','ㅐ']},
  {eng:'son', hangul:'아들', roman:'adeul', jamos:['ㅇ','ㅏ','ㄷ','ㅡ','ㄹ']},
  {eng:'daughter', hangul:'딸', roman:'ttal', jamos:['ㄸ','ㅏ','ㄹ']},
  {eng:'store', hangul:'가게', roman:'gage', jamos:['ㄱ','ㅏ','ㄱ','ㅔ']},
  {eng:'hospital', hangul:'병원', roman:'byeong-won', jamos:['ㅂ','ㅕ','ㅇ','ㅇ','ㅝ','ㄴ']},
  {eng:'restaurant', hangul:'식당', roman:'sikdang', jamos:['ㅅ','ㅣ','ㄱ','ㄷ','ㅏ','ㅇ']},
  {eng:'bank', hangul:'은행', roman:'eunhaeng', jamos:['ㅇ','ㅡ','ㄴ','ㅎ','ㅐ','ㅇ']},
  {eng:'post office', hangul:'우체국', roman:'ucheguk', jamos:['ㅇ','ㅜ','ㅊ','ㅔ','ㄱ','ㅜ','ㄱ']},
  {eng:'library', hangul:'도서관', roman:'doseogwan', jamos:['ㄷ','ㅗ','ㅅ','ㅓ','ㄱ','ㅗ','ㅏ','ㄴ']},
  {eng:'yesterday', hangul:'어제', roman:'eoje', jamos:['ㅇ','ㅓ','ㅈ','ㅔ']},
  {eng:'tomorrow', hangul:'내일', roman:'nae-il', jamos:['ㄴ','ㅐ','ㅇ','ㅣ','ㄹ']},
  {eng:'week', hangul:'주', roman:'ju', jamos:['ㅈ','ㅜ']},
  {eng:'month', hangul:'달', roman:'dal', jamos:['ㄷ','ㅏ','ㄹ']},
  {eng:'year', hangul:'년', roman:'nyeon', jamos:['ㄴ','ㅕ','ㄴ']},
  {eng:'fish', hangul:'물고기', roman:'mulgogi', jamos:['ㅁ','ㅜ','ㄹ','ㄱ','ㅗ','ㄱ','ㅣ']},
  {eng:'bear', hangul:'곰', roman:'gom', jamos:['ㄱ','ㅗ','ㅁ']},
  {eng:'bird', hangul:'새', roman:'sae', jamos:['ㅅ','ㅐ']},
  {eng:'lion', hangul:'사자', roman:'saja', jamos:['ㅅ','ㅏ','ㅈ','ㅏ']},
  {eng:'tiger', hangul:'호랑이', roman:'horang-i', jamos:['ㅎ','ㅗ','ㄹ','ㅏ','ㅇ','ㅣ']},
  {eng:'coffee', hangul:'커피', roman:'keopi', jamos:['ㅋ','ㅓ','ㅍ','ㅣ']},
  {eng:'tea', hangul:'차', roman:'cha', jamos:['ㅊ','ㅏ']},
  {eng:'fruit', hangul:'과일', roman:'gwail', jamos:['ㄱ','ㅗ','ㅏ','ㅇ','ㅣ','ㄹ']},
  {eng:'vegetable', hangul:'채소', roman:'chaeso', jamos:['ㅊ','ㅐ','ㅅ','ㅗ']},
  {eng:'sugar', hangul:'설탕', roman:'seoltang', jamos:['ㅅ','ㅓ','ㄹ','ㅌ','ㅏ','ㅇ']},
  {eng:'salt', hangul:'소금', roman:'sogeum', jamos:['ㅅ','ㅗ','ㄱ','ㅡ','ㅁ']},
  {eng:'brother', hangul:'형제', roman:'hyeongje', jamos:['ㅎ','ㅕ','ㅇ','ㅈ','ㅔ']},
  {eng:'sister', hangul:'자매', roman:'jamae', jamos:['ㅈ','ㅏ','ㅁ','ㅐ']},
  {eng:'uncle', hangul:'삼촌', roman:'samchon', jamos:['ㅅ','ㅏ','ㅁ','ㅊ','ㅗ','ㄴ']},
  {eng:'aunt', hangul:'이모', roman:'imo', jamos:['ㅇ','ㅣ','ㅁ','ㅗ']},
  {eng:'cousin', hangul:'사촌', roman:'sachon', jamos:['ㅅ','ㅏ','ㅊ','ㅗ','ㄴ']},
  {eng:'ocean', hangul:'바다', roman:'bada', jamos:['ㅂ','ㅏ','ㄷ','ㅏ']},
  {eng:'mountain', hangul:'산', roman:'san', jamos:['ㅅ','ㅏ','ㄴ']},
  {eng:'river', hangul:'강', roman:'gang', jamos:['ㄱ','ㅏ','ㅇ']},
  {eng:'sky', hangul:'하늘', roman:'haneul', jamos:['ㅎ','ㅏ','ㄴ','ㅡ','ㄹ']},
  {eng:'star', hangul:'별', roman:'byeol', jamos:['ㅂ','ㅕ','ㄹ']},
  {eng:'moon', hangul:'달', roman:'dal', jamos:['ㄷ','ㅏ','ㄹ']},
  {eng:'sun', hangul:'해', roman:'hae', jamos:['ㅎ','ㅐ']},
  {eng:'cloud', hangul:'구름', roman:'gureum', jamos:['ㄱ','ㅜ','ㄹ','ㅡ','ㅁ']},
  {eng:'rain', hangul:'비', roman:'bi', jamos:['ㅂ','ㅣ']},
  {eng:'snow', hangul:'눈', roman:'nun', jamos:['ㄴ','ㅜ','ㄴ']},
  {eng:'wind', hangul:'바람', roman:'baram', jamos:['ㅂ','ㅏ','ㄹ','ㅏ','ㅁ']},
  {eng:'fire', hangul:'불', roman:'bul', jamos:['ㅂ','ㅜ','ㄹ']},
  {eng:'soil', hangul:'흙', roman:'heuk', jamos:['ㅎ','ㅡ','ㄱ']},
  {eng:'flower', hangul:'꽃', roman:'kkot', jamos:['ㄲ','ㅗ','ㅊ']},
  {eng:'tree', hangul:'나무', roman:'namu', jamos:['ㄴ','ㅏ','ㅁ','ㅜ']},
  {eng:'spring', hangul:'봄', roman:'bom', jamos:['ㅂ','ㅗ','ㅁ']},
  {eng:'summer', hangul:'여름', roman:'yeoreum', jamos:['ㅇ','ㅕ','ㄹ','ㅡ','ㅁ']},
  {eng:'autumn', hangul:'가을', roman:'ga-eul', jamos:['ㄱ','ㅏ','ㅇ','ㅡ','ㄹ']},
  {eng:'winter', hangul:'겨울', roman:'gyeoul', jamos:['ㄱ','ㅕ','ㅇ','ㅜ','ㄹ']},
  {eng:'love', hangul:'사랑', roman:'sarang', jamos:['ㅅ','ㅏ','ㄹ','ㅏ','ㅇ']},
  {eng:'happy', hangul:'행복', roman:'haengbok', jamos:['ㅎ','ㅐ','ㅇ','ㅂ','ㅗ','ㄱ']},
  {eng:'anger', hangul:'화', roman:'hwa', jamos:['ㅎ','ㅗ','ㅏ']},
  {eng:'fear', hangul:'두려움', roman:'duryeoum', jamos:['ㄷ','ㅜ','ㄹ','ㅕ','ㅇ','ㅜ','ㅁ']},
  {eng:'hope', hangul:'희망', roman:'huimang', jamos:['ㅎ','ㅢ','ㅁ','ㅏ','ㅇ']},
  {eng:'peace', hangul:'평화', roman:'pyeonghwa', jamos:['ㅍ','ㅕ','ㅇ','ㅎ','ㅗ','ㅏ']},
  {eng:'today', hangul:'오늘', roman:'oneul', jamos:['ㅇ', 'ㅗ', 'ㄴ', 'ㅡ', 'ㄹ']},
  {eng:'morning', hangul:'아침', roman:'achim', jamos:['ㅇ', 'ㅏ', 'ㅊ', 'ㅣ', 'ㅁ']},
  {eng:'evening', hangul:'저녁', roman:'jeonyeok', jamos:['ㅈ', 'ㅓ', 'ㄴ', 'ㅕ', 'ㄱ']},
  {eng:'day', hangul:'낮', roman:'nat', jamos:['ㄴ', 'ㅏ', 'ㅈ']},
  {eng:'night', hangul:'밤', roman:'bam', jamos:['ㅂ', 'ㅏ', 'ㅁ']},
  {eng:'name', hangul:'이름', roman:'ireum', jamos:['ㅇ','ㅣ','ㄹ','ㅡ','ㅁ']},
  {eng:'age', hangul:'나이', roman:'na-i', jamos:['ㄴ','ㅏ','ㅇ','ㅣ']},
  {eng:'country', hangul:'나라', roman:'nara', jamos:['ㄴ','ㅏ','ㄹ','ㅏ']},
  {eng:'city', hangul:'도시', roman:'dosi', jamos:['ㄷ','ㅗ','ㅅ','ㅣ']},
  {eng:'home', hangul:'집', roman:'jip', jamos:['ㅈ','ㅣ','ㅂ']},
  {eng:'school', hangul:'학교', roman:'hakgyo', jamos:['ㅎ','ㅏ','ㄱ','ㄱ','ㅛ']},
  {eng:'company', hangul:'회사', roman:'hoesa', jamos:['ㅎ','ㅗ','ㅣ','ㅅ','ㅏ']},
  {eng:'family', hangul:'가족', roman:'gajok', jamos:['ㄱ','ㅏ','ㅈ','ㅗ','ㄱ']},
  {eng:'baby', hangul:'아기', roman:'agi', jamos:['ㅇ','ㅏ','ㄱ','ㅣ']},
  {eng:'boy', hangul:'소년', roman:'sonyeon', jamos:['ㅅ','ㅗ','ㄴ','ㅕ','ㄴ']},
  {eng:'girl', hangul:'소녀', roman:'sonyeo', jamos:['ㅅ','ㅗ','ㄴ','ㅕ']},
  {eng:'man', hangul:'남자', roman:'namja', jamos:['ㄴ','ㅏ','ㅁ','ㅈ','ㅏ']},
  {eng:'woman', hangul:'여자', roman:'yeoja', jamos:['ㅇ','ㅕ','ㅈ','ㅏ']},
  {eng:'person', hangul:'사람', roman:'saram', jamos:['ㅅ','ㅏ','ㄹ','ㅏ','ㅁ']},
  {eng:'teacher', hangul:'선생님', roman:'seonsaengnim', jamos:['ㅅ','ㅓ','ㄴ','ㅅ','ㅐ','ㅇ','ㄴ','ㅣ','ㅁ']},
  {eng:'student', hangul:'학생', roman:'haksaeng', jamos:['ㅎ','ㅏ','ㄱ','ㅅ','ㅐ','ㅇ']},
  {eng:'doctor', hangul:'의사', roman:'uisa', jamos:['ㅇ','ㅢ','ㅅ','ㅏ']},
  {eng:'police officer', hangul:'경찰', roman:'gyeongchal', jamos:['ㄱ','ㅕ','ㅇ','ㅊ','ㅏ','ㄹ']},
  {eng:'firefighter', hangul:'소방관', roman:'sobanggwan', jamos:['ㅅ','ㅗ','ㅂ','ㅏ','ㅇ','ㄱ','ㅗ','ㅏ','ㄴ']},
  {eng:'nurse', hangul:'간호사', roman:'ganhosa', jamos:['ㄱ','ㅏ','ㄴ','ㅎ','ㅗ','ㅅ','ㅏ']},
  {eng:'waiter/waitress', hangul:'종업원', roman:'jong-eopwon', jamos:['ㅈ','ㅗ','ㅇ','ㅇ','ㅓ','ㅂ','ㅇ','ㅝ','ㄴ']},
  {eng:'engineer', hangul:'엔지니어', roman:'enjinieo', jamos:['ㅇ','ㅔ','ㄴ','ㅈ','ㅣ','ㄴ','ㅣ','ㅇ','ㅓ']},
  {eng:'actor', hangul:'배우', roman:'baeu', jamos:['ㅂ','ㅐ','ㅇ','ㅜ']},
  {eng:'singer', hangul:'가수', roman:'gasu', jamos:['ㄱ','ㅏ','ㅅ','ㅜ']},
  {eng:'athlete', hangul:'운동선수', roman:'undongseonsu', jamos:['ㅇ','ㅜ','ㄴ','ㄷ','ㅗ','ㅇ','ㅅ','ㅓ','ㄴ','ㅅ','ㅜ']},
  {eng:'cook', hangul:'요리사', roman:'yorisa', jamos:['ㅇ','ㅛ','ㄹ','ㅣ','ㅅ','ㅏ']},
  {eng:'chef', hangul:'요리사', roman:'yorisa', jamos:['ㅇ','ㅛ','ㄹ','ㅣ','ㅅ','ㅏ']},
  {eng:'artist', hangul:'예술가', roman:'yesulga', jamos:['ㅇ','ㅖ','ㅅ','ㅜ','ㄹ','ㄱ','ㅏ']},
  {eng:'singer', hangul:'가수', roman:'gasu', jamos:['ㄱ','ㅏ','ㅅ','ㅜ']},
  {eng:'manager', hangul:'매니저', roman:'maenijeo', jamos:['ㅁ','ㅐ','ㄴ','ㅣ','ㅈ','ㅓ']},
  {eng:'president', hangul:'대통령', roman:'daetongnyeong', jamos:['ㄷ','ㅐ','ㅌ','ㅗ','ㅇ','ㄴ','ㅕ','ㅇ']},
  {eng:'king', hangul:'왕', roman:'wang', jamos:['ㅇ','ㅗ','ㅏ','ㅇ']},
  {eng:'queen', hangul:'여왕', roman:'yeowang', jamos:['ㅇ','ㅕ','ㅇ','ㅗ','ㅏ','ㅇ']},
  {eng:'strawberry', hangul:'딸기', roman:'ttalgi', jamos:['ㄸ','ㅏ','ㄹ','ㄱ','ㅣ']},
  {eng:'grape', hangul:'포도', roman:'podo', jamos:['ㅍ','ㅗ','ㄷ','ㅗ']},
  {eng:'banana', hangul:'바나나', roman:'banana', jamos:['ㅂ','ㅏ','ㄴ','ㅏ','ㄴ','ㅏ']},
  {eng:'orange', hangul:'오렌지', roman:'orenji', jamos:['ㅇ','ㅗ','ㄹ','ㅔ','ㄴ','ㅈ','ㅣ']},
  {eng:'watermelon', hangul:'수박', roman:'subak', jamos:['ㅅ','ㅜ','ㅂ','ㅏ','ㄱ']},
  {eng:'melon', hangul:'멜론', roman:'mellon', jamos:['ㅁ','ㅔ','ㄹ','ㄹ','ㅗ','ㄴ']},
  {eng:'peach', hangul:'복숭아', roman:'boksung-a', jamos:['ㅂ','ㅗ','ㄱ','ㅅ','ㅜ','ㅇ','ㅇ','ㅏ']},
  {eng:'cherry', hangul:'체리', roman:'cheri', jamos:['ㅊ','ㅔ','ㄹ','ㅣ']},
  {eng:'lemon', hangul:'레몬', roman:'remon', jamos:['ㄹ','ㅔ','ㅁ','ㅗ','ㄴ']},
  {eng:'kiwi', hangul:'키위', roman:'kiwi', jamos:['ㅋ','ㅣ','ㅇ','ㅜ','ㅣ']},
  {eng:'pineapple', hangul:'파인애플', roman:'pain-aep-eul', jamos:['ㅍ','ㅏ','ㅇ','ㅣ','ㄴ','ㅇ','ㅐ','ㅍ','ㅡ','ㄹ']},
  {eng:'mango', hangul:'망고', roman:'manggo', jamos:['ㅁ','ㅏ','ㅇ','ㄱ','ㅗ']},
  {eng:'pear', hangul:'배', roman:'bae', jamos:['ㅂ','ㅐ']},
  {eng:'persimmon', hangul:'감', roman:'gam', jamos:['ㄱ','ㅏ','ㅁ']},
  {eng:'egg', hangul:'계란', roman:'gyeran', jamos:['ㄱ','ㅖ','ㄹ','ㅏ','ㄴ']},
  {eng:'cheese', hangul:'치즈', roman:'chijeu', jamos:['ㅊ','ㅣ','ㅈ','ㅡ']},
  {eng:'yogurt', hangul:'요구르트', roman:'yoguruteu', jamos:['ㅇ','ㅛ','ㄱ','ㅜ','ㄹ','ㅡ','ㅌ','ㅡ']},
  {eng:'pizza', hangul:'피자', roman:'pija', jamos:['ㅍ','ㅣ','ㅈ','ㅏ']},
  {eng:'hamburger', hangul:'햄버거', roman:'haembeogeo', jamos:['ㅎ','ㅐ','ㅁ','ㅂ','ㅓ','ㄱ','ㅓ']},
  {eng:'sandwich', hangul:'샌드위치', roman:'saendeuwichi', jamos:['ㅅ','ㅐ','ㄴ','ㄷ','ㅡ','ㅇ','ㅜ','ㅣ','ㅊ','ㅣ']},
  {eng:'soup', hangul:'수프', roman:'supeu', jamos:['ㅅ','ㅜ','ㅍ','ㅡ']},
  {eng:'salad', hangul:'샐러드', roman:'saelleodeu', jamos:['ㅅ','ㅐ','ㄹ','ㄹ','ㅓ','ㄷ','ㅡ']},
  {eng:'ice cream', hangul:'아이스크림', roman:'aiseukeurim', jamos:['ㅇ','ㅏ','ㅇ','ㅣ','ㅅ','ㅡ','ㅋ','ㅡ','ㄹ','ㅣ','ㅁ']},
  {eng:'cake', hangul:'케이크', roman:'keikeu', jamos:['ㅋ','ㅔ','ㅇ','ㅣ','ㅋ','ㅡ']},
  {eng:'cookie', hangul:'쿠키', roman:'kuki', jamos:['ㅋ','ㅜ','ㅋ','ㅣ']},
  {eng:'chocolate', hangul:'초콜릿', roman:'chokollit', jamos:['ㅊ','ㅗ','ㅋ','ㅗ','ㄹ','ㅣ','ㅅ']},
  {eng:'candy', hangul:'사탕', roman:'satang', jamos:['ㅅ','ㅏ','ㅌ','ㅏ','ㅇ']},
  {eng:'soda', hangul:'탄산음료', roman:'tansaneumnyo', jamos:['ㅌ','ㅏ','ㄴ','ㅅ','ㅏ','ㄴ','ㅇ','ㅡ','ㅁ','ㄴ','ㅕ']},
  {eng:'juice', hangul:'주스', roman:'juseu', jamos:['ㅈ','ㅜ','ㅅ','ㅡ']},
  {eng:'coffee shop', hangul:'카페', roman:'kape', jamos:['ㅋ','ㅏ','ㅍ','ㅔ']},
  {eng:'supermarket', hangul:'마트', roman:'mateu', jamos:['ㅁ','ㅏ','ㅌ','ㅡ']},
  {eng:'subway', hangul:'지하철', roman:'jihacheol', jamos:['ㅈ','ㅣ','ㅎ','ㅏ','ㅊ','ㅓ','ㄹ']},
  {eng:'airplane', hangul:'비행기', roman:'bihaenggi', jamos:['ㅂ','ㅣ','ㅎ','ㅐ','ㅇ','ㄱ','ㅣ']},
  {eng:'bicycle', hangul:'자전거', roman:'jajeongeo', jamos:['ㅈ','ㅏ','ㅈ','ㅓ','ㄴ','ㄱ','ㅓ']},
  {eng:'motorcycle', hangul:'오토바이', roman:'otobai', jamos:['ㅇ','ㅗ','ㅌ','ㅗ','ㅂ','ㅏ','ㅇ','ㅣ']},
  {eng:'ship', hangul:'배', roman:'bae', jamos:['ㅂ','ㅐ']},
  {eng:'apartment', hangul:'아파트', roman:'apateu', jamos:['ㅇ','ㅏ','ㅍ','ㅏ','ㅌ','ㅡ']},
  {eng:'hotel', hangul:'호텔', roman:'hotel', jamos:['ㅎ','ㅗ','ㅌ','ㅔ','ㄹ']},
  {eng:'road', hangul:'도로', roman:'doro', jamos:['ㄷ','ㅗ','ㄹ','ㅗ']},
  {eng:'bridge', hangul:'다리', roman:'dari', jamos:['ㄷ','ㅏ','ㄹ','ㅣ']},
  {eng:'park', hangul:'공원', roman:'gong-won', jamos:['ㄱ','ㅗ','ㅇ','ㅇ','ㅝ','ㄴ']},
  {eng:'building', hangul:'건물', roman:'geonmul', jamos:['ㄱ','ㅓ','ㄴ','ㅁ','ㅜ','ㄹ']},
  {eng:'hospital', hangul:'병원', roman:'byeong-won', jamos:['ㅂ','ㅕ','ㅇ','ㅇ','ㅝ','ㄴ']},
  {eng:'fire station', hangul:'소방서', roman:'sobangseo', jamos:['ㅅ','ㅗ','ㅂ','ㅏ','ㅇ','ㅅ','ㅓ']},
  {eng:'police station', hangul:'경찰서', roman:'gyeongchalseo', jamos:['ㄱ','ㅕ','ㅇ','ㅊ','ㅏ','ㄹ','ㅅ','ㅓ']},
  {eng:'court', hangul:'법원', roman:'beobwon', jamos:['ㅂ','ㅓ','ㅂ','ㅇ','ㅝ','ㄴ']},
  {eng:'government office', hangul:'관공서', roman:'gwangongseo', jamos:['ㄱ','ㅗ','ㅏ','ㄴ','ㄱ','ㅗ','ㅇ','ㅅ','ㅓ']},
  {eng:'airport', hangul:'공항', roman:'gonghang', jamos:['ㄱ','ㅗ','ㅇ','ㅎ','ㅏ','ㅇ']},
  {eng:'stadium', hangul:'경기장', roman:'gyeonggijang', jamos:['ㄱ','ㅕ','ㅇ','ㄱ','ㅣ','ㅈ','ㅏ','ㅇ']},
  {eng:'market', hangul:'시장', roman:'sijang', jamos:['ㅅ','ㅣ','ㅈ','ㅏ','ㅇ']},
  {eng:'theater', hangul:'극장', roman:'geukjang', jamos:['ㄱ','ㅡ','ㄱ','ㅈ','ㅏ','ㅇ']},
  {eng:'movie theater', hangul:'영화관', roman:'yeonghwagwan', jamos:['ㅇ','ㅕ','ㅇ','ㅎ','ㅗ','ㅏ','ㄱ','ㅗ','ㅏ','ㄴ']},
  {eng:'museum', hangul:'박물관', roman:'bangmulgwan', jamos:['ㅂ','ㅏ','ㄱ','ㅁ','ㅜ','ㄹ','ㄱ','ㅗ','ㅏ','ㄴ']},
  {eng:'art gallery', hangul:'미술관', roman:'misulgwan', jamos:['ㅁ','ㅣ','ㅅ','ㅜ','ㄹ','ㄱ','ㅗ','ㅏ','ㄴ']},
  {eng:'zoo', hangul:'동물원', roman:'dongmulwon', jamos:['ㄷ','ㅗ','ㅇ','ㅁ','ㅜ','ㄹ','ㅇ','ㅝ','ㄴ']},
  {eng:'aquarium', hangul:'아쿠아리움', roman:'akuarium', jamos:['ㅇ','ㅏ','ㅋ','ㅜ','ㅇ','ㅏ','ㄹ','ㅣ','ㅇ','ㅜ','ㅁ']},
  {eng:'concert hall', hangul:'공연장', roman:'gongyeonjang', jamos:['ㄱ','ㅗ','ㅇ','ㅇ','ㅕ','ㄴ','ㅈ','ㅏ','ㅇ']},
  {eng:'desk', hangul:'책상', roman:'chaeksang', jamos:['ㅊ','ㅐ','ㄱ','ㅅ','ㅏ','ㅇ']},
  {eng:'light', hangul:'전등', roman:'jeondeung', jamos:['ㅈ','ㅓ','ㄴ','ㄷ','ㅡ','ㅇ']},
  {eng:'clock', hangul:'시계', roman:'sigye', jamos:['ㅅ','ㅣ','ㄱ','ㅖ']},
  {eng:'towel', hangul:'수건', roman:'suggeon', jamos:['ㅅ','ㅜ','ㄱ','ㅓ','ㄴ']},
  {eng:'spoon', hangul:'숟가락', roman:'sutgarak', jamos:['ㅅ','ㅜ','ㄷ','ㄱ','ㅏ','ㄹ','ㅏ','ㄱ']},
  {eng:'chopsticks', hangul:'젓가락', roman:'jeotgarak', jamos:['ㅈ','ㅓ','ㅅ','ㄱ','ㅏ','ㄹ','ㅏ','ㄱ']},
  {eng:'knife', hangul:'칼', roman:'kal', jamos:['ㅋ','ㅏ','ㄹ']},
  {eng:'fork', hangul:'포크', roman:'pokeu', jamos:['ㅍ','ㅗ','ㅋ','ㅡ']},
  {eng:'bowl', hangul:'그릇', roman:'geureut', jamos:['ㄱ','ㅡ','ㄹ','ㅡ','ㅅ']},
  {eng:'plate', hangul:'접시', roman:'jeopsi', jamos:['ㅈ','ㅓ','ㅂ','ㅅ','ㅣ']},
  {eng:'cup', hangul:'컵', roman:'keop', jamos:['ㅋ','ㅓ','ㅂ']},
  {eng:'bottle', hangul:'병', roman:'byeong', jamos:['ㅂ','ㅕ','ㅇ']},
  {eng:'bag', hangul:'가방', roman:'gabang', jamos:['ㄱ','ㅏ','ㅂ','ㅏ','ㅇ']},
  {eng:'wallet', hangul:'지갑', roman:'jigap', jamos:['ㅈ','ㅣ','ㄱ','ㅏ','ㅂ']},
  {eng:'key', hangul:'열쇠', roman:'yeolswe', jamos:['ㅇ','ㅕ','ㄹ','ㅅ','ㅙ']},
  {eng:'glasses', hangul:'안경', roman:'angyeong', jamos:['ㅇ','ㅏ','ㄴ','ㄱ','ㅕ','ㅇ']},
  {eng:'shoes', hangul:'신발', roman:'sinbal', jamos:['ㅅ','ㅣ','ㄴ','ㅂ','ㅏ','ㄹ']},
  {eng:'hat', hangul:'모자', roman:'moja', jamos:['ㅁ','ㅗ','ㅈ','ㅏ']},
  {eng:'gloves', hangul:'장갑', roman:'janggap', jamos:['ㅈ','ㅏ','ㅇ','ㄱ','ㅏ','ㅂ']},
  {eng:'umbrella', hangul:'우산', roman:'usan', jamos:['ㅇ','ㅜ','ㅅ','ㅏ','ㄴ']},
  {eng:'passport', hangul:'여권', roman:'yeogwon', jamos:['ㅇ','ㅕ','ㄱ','ㅗ','ㅓ','ㄴ']},
  {eng:'ticket', hangul:'표', roman:'pyo', jamos:['ㅍ','ㅛ']},
  {eng:'camera', hangul:'카메라', roman:'kamera', jamos:['ㅋ','ㅏ','ㅁ','ㅔ','ㄹ','ㅏ']},
  {eng:'microphone', hangul:'마이크', roman:'maikeu', jamos:['ㅁ','ㅏ','ㅇ','ㅣ','ㅋ','ㅡ']},
  {eng:'speaker', hangul:'스피커', roman:'seupikeo', jamos:['ㅅ','ㅡ','ㅍ','ㅣ','ㅋ','ㅓ']},
  {eng:'monitor', hangul:'모니터', roman:'moniteo', jamos:['ㅁ','ㅗ','ㄴ','ㅣ','ㅌ','ㅓ']},
  {eng:'mouse', hangul:'마우스', roman:'mauseu', jamos:['ㅁ','ㅏ','ㅇ','ㅡ','ㅅ','ㅡ']},
  {eng:'keyboard', hangul:'키보드', roman:'kibodeu', jamos:['ㅋ','ㅣ','ㅂ','ㅗ','ㄷ','ㅡ']},
  {eng:'printer', hangul:'프린터', roman:'peurinteo', jamos:['ㅍ','ㅡ','ㄹ','ㅣ','ㄴ','ㅌ','ㅓ']},
  {eng:'robot', hangul:'로봇', roman:'robot', jamos:['ㄹ','ㅗ','ㅂ','ㅗ','ㅅ']},
  {eng:'catfish', hangul:'메기', roman:'megi', jamos:['ㅁ','ㅔ','ㄱ','ㅣ']},
  {eng:'rabbit', hangul:'토끼', roman:'tokki', jamos:['ㅌ','ㅗ','ㄲ','ㅣ']},
  {eng:'mouse', hangul:'쥐', roman:'jwi', jamos:['ㅈ','ㅟ']},
  {eng:'horse', hangul:'말', roman:'mal', jamos:['ㅁ','ㅏ','ㄹ']},
  {eng:'cow', hangul:'소', roman:'so', jamos:['ㅅ','ㅗ']},
  {eng:'sheep', hangul:'양', roman:'yang', jamos:['ㅇ','ㅑ','ㅇ']},
  {eng:'goat', hangul:'염소', roman:'yeomso', jamos:['ㅇ','ㅕ','ㅁ','ㅅ','ㅗ']},
  {eng:'pig', hangul:'돼지', roman:'dwaeji', jamos:['ㄷ','ㅗ','ㅐ','ㅈ','ㅣ']},
  {eng:'monkey', hangul:'원숭이', roman:'wonsung-i', jamos:['ㅇ','ㅝ','ㄴ','ㅅ','ㅜ','ㅇ','ㅇ','ㅣ']},
  {eng:'whale', hangul:'고래', roman:'gorae', jamos:['ㄱ','ㅗ','ㄹ','ㅐ']},
  {eng:'dolphin', hangul:'돌고래', roman:'dolgorae', jamos:['ㄷ','ㅗ','ㄹ','ㄱ','ㅗ','ㄹ','ㅐ']},
  {eng:'shark', hangul:'상어', roman:'sang-eo', jamos:['ㅅ','ㅏ','ㅇ','ㅇ','ㅓ']},
  {eng:'snake', hangul:'뱀', roman:'baem', jamos:['ㅂ','ㅐ','ㅁ']},
  {eng:'elephant', hangul:'코끼리', roman:'kokkiri', jamos:['ㅋ','ㅗ','ㄲ','ㅣ','ㄹ','ㅣ']},
  {eng:'giraffe', hangul:'기린', jamos:['ㄱ','ㅣ','ㄹ','ㅣ','ㄴ']},
  {eng:'fox', hangul:'여우', roman:'yeou', jamos:['ㅇ','ㅕ','ㅇ','ㅜ']},
  {eng:'wolf', hangul:'늑대', roman:'neukdae', jamos:['ㄴ','ㅡ','ㄱ','ㄷ','ㅐ']},
  {eng:'frog', hangul:'개구리', roman:'gaeguri', jamos:['ㄱ','ㅐ','ㄱ','ㅜ','ㄹ','ㅣ']},
  {eng:'duck', hangul:'오리', roman:'ori', jamos:['ㅇ','ㅗ','ㄹ','ㅣ']},
  {eng:'chicken', hangul:'닭', roman:'dak', jamos:['ㄷ','ㅏ','ㄹ','ㄱ']},
  {eng:'rooster', hangul:'수탉', roman:'sutak', jamos:['ㅅ','ㅜ','ㄷ','ㅏ','ㄹ','ㄱ']},
  {eng:'hen', hangul:'암탉', roman:'amtak', jamos:['ㅇ','ㅏ','ㅁ','ㄷ','ㅏ','ㄹ','ㄱ']},
  {eng:'geese', hangul:'거위', roman:'geowi', jamos:['ㄱ','ㅓ','ㅇ','ㅜ','ㅣ']},
  {eng:'swallow', hangul:'제비', roman:'jebi', jamos:['ㅈ','ㅔ','ㅂ','ㅣ']},
  {eng:'magpie', hangul:'까치', roman:'kkachi', jamos:['ㄲ','ㅏ','ㅊ','ㅣ']},
  {eng:'sparrow', hangul:'참새', roman:'chamsae', jamos:['ㅊ','ㅏ','ㅁ','ㅅ','ㅐ']},
  {eng:'crow', hangul:'까마귀', roman:'kkamagwi', jamos:['ㄲ','ㅏ','ㅁ','ㅏ','ㄱ','ㅜ','ㅣ']},
  {eng:'eagle', hangul:'독수리', roman:'doksuri', jamos:['ㄷ','ㅗ','ㄱ','ㅅ','ㅜ','ㄹ','ㅣ']},
  {eng:'television', hangul:'텔레비전', roman:'tellebijeon', jamos:['ㅌ','ㅔ','ㄹ','ㄹ','ㅔ','ㅂ','ㅣ','ㅈ','ㅓ','ㄴ']},
  {eng:'refrigerator', hangul:'냉장고', roman:'naengjanggo', jamos:['ㄴ','ㅐ','ㅇ','ㅈ','ㅏ','ㅇ','ㄱ','ㅗ']},
  {eng:'washing machine', hangul:'세탁기', roman:'setakgi', jamos:['ㅅ','ㅔ','ㅌ','ㅏ','ㄱ','ㄱ','ㅣ']},
  {eng:'vacuum cleaner', hangul:'청소기', roman:'cheongsogi', jamos:['ㅊ','ㅓ','ㅇ','ㅅ','ㅗ','ㄱ','ㅣ']},
  {eng:'air conditioner', hangul:'에어컨', roman:'eeokeon', jamos:['ㅇ','ㅔ','ㅇ','ㅓ','ㅋ','ㅓ','ㄴ']},
  {eng:'heater', hangul:'난로', roman:'nallo', jamos:['ㄴ','ㅏ','ㄹ','ㄹ','ㅗ']},
  {eng:'fan', hangul:'선풍기', roman:'seonpunggi', jamos:['ㅅ','ㅓ','ㄴ','ㅍ','ㅜ','ㅇ','ㄱ','ㅣ']},
  {eng:'oven', hangul:'오븐', roman:'obeun', jamos:['ㅇ','ㅗ','ㅂ','ㅡ','ㄴ']},
  {eng:'microwave', hangul:'전자레인지', roman:'jeonjareinji', jamos:['ㅈ','ㅓ','ㄴ','ㅈ','ㅏ','ㄹ','ㅔ','ㅇ','ㅣ','ㄴ','ㅈ','ㅣ']},
  {eng:'toilet', hangul:'변기', roman:'byeongi', jamos:['ㅂ','ㅕ','ㄴ','ㄱ','ㅣ']},
  {eng:'sink', hangul:'싱크대', roman:'singkeudae', jamos:['ㅅ','ㅣ','ㅇ','ㅋ','ㅡ','ㄷ','ㅐ']},
  {eng:'mirror', hangul:'거울', roman:'geoul', jamos:['ㄱ','ㅓ','ㅇ','ㅜ','ㄹ']},
  {eng:'toothbrush', hangul:'칫솔', roman:'chitsol', jamos:['ㅊ','ㅣ','ㅅ','ㅅ','ㅗ','ㄹ']},
  {eng:'toothpaste', hangul:'치약', roman:'chiyak', jamos:['ㅊ','ㅣ','ㅇ','ㅑ','ㄱ']},
  {eng:'soap', hangul:'비누', roman:'binu', jamos:['ㅂ','ㅣ','ㄴ','ㅜ']},
  {eng:'shampoo', hangul:'샴푸', roman:'syampu', jamos:['ㅅ','ㅑ','ㅁ','ㅍ','ㅜ']},
  {eng:'clothes', hangul:'옷', roman:'ot', jamos:['ㅇ','ㅗ','ㅅ']},
  {eng:'shirt', hangul:'셔츠', roman:'syeocheu', jamos:['ㅅ','ㅕ','ㅊ','ㅡ']},
  {eng:'pants', hangul:'바지', roman:'baji', jamos:['ㅂ','ㅏ','ㅈ','ㅣ']},
  {eng:'skirt', hangul:'치마', roman:'chima', jamos:['ㅊ','ㅣ','ㅁ','ㅏ']},
  {eng:'dress', hangul:'원피스', roman:'wonpiseu', jamos:['ㅇ','ㅝ','ㄴ','ㅍ','ㅣ','ㅅ','ㅡ']},
  {eng:'coat', hangul:'코트', roman:'koteu', jamos:['ㅋ','ㅗ','ㅌ','ㅡ']},
  {eng:'jacket', hangul:'재킷', roman:'jaekit', jamos:['ㅈ','ㅐ','ㅋ','ㅣ','ㅅ']},
  {eng:'sweater', hangul:'스웨터', roman:'seuweteo', jamos:['ㅅ','ㅡ','ㅇ','ㅜ','ㅔ','ㅌ','ㅓ']},
  {eng:'socks', hangul:'양말', roman:'yangmal', jamos:['ㅇ','ㅑ','ㅇ','ㅁ','ㅏ','ㄹ']},
  {eng:'pajamas', hangul:'잠옷', roman:'jamot', jamos:['ㅈ','ㅏ','ㅁ','ㅗ','ㅅ']},
  {eng:'ring', hangul:'반지', roman:'banji', jamos:['ㅂ','ㅏ','ㄴ','ㅈ','ㅣ']},
  {eng:'necklace', hangul:'목걸이', roman:'mokgeori', jamos:['ㅁ','ㅗ','ㄱ','ㄱ','ㅓ','ㄹ','ㅣ']},
  {eng:'earrings', hangul:'귀걸이', roman:'gwigeori', jamos:['ㄱ','ㅜ','ㅣ','ㄱ','ㅓ','ㄹ','ㅣ']},
  {eng:'arm', hangul:'팔', roman:'pal', jamos:['ㅍ','ㅏ','ㄹ']},
  {eng:'leg', hangul:'다리', roman:'dari', jamos:['ㄷ','ㅏ','ㄹ','ㅣ']},
  {eng:'finger', hangul:'손가락', roman:'songarak', jamos:['ㅅ','ㅗ','ㄴ','ㄱ','ㅏ','ㄹ','ㅏ','ㄱ']},
  {eng:'toe', hangul:'발가락', roman:'balgarak', jamos:['ㅂ','ㅏ','ㄹ','ㄱ','ㅏ','ㄹ','ㅏ','ㄱ']},
  {eng:'stomach', hangul:'배', roman:'bae', jamos:['ㅂ','ㅐ']},
  {eng:'back', hangul:'등', roman:'deung', jamos:['ㄷ','ㅡ','ㅇ']},
  {eng:'chest', hangul:'가슴', roman:'gaseum', jamos:['ㄱ','ㅏ','ㅅ','ㅡ','ㅁ']},
  {eng:'shoulder', hangul:'어깨', roman:'eokkae', jamos:['ㅇ','ㅓ','ㄲ','ㅐ']},
  {eng:'elbow', hangul:'팔꿈치', roman:'palkkumchi', jamos:['ㅍ','ㅏ','ㄹ','ㄲ','ㅜ','ㅁ','ㅊ','ㅣ']},
  {eng:'knee', hangul:'무릎', roman:'mureup', jamos:['ㅁ','ㅜ','ㄹ','ㅡ','ㅂ']},
  {eng:'ankle', hangul:'발목', roman:'balmok', jamos:['ㅂ','ㅏ','ㄹ','ㅁ','ㅗ','ㄱ']},
  {eng:'brain', hangul:'뇌', roman:'noe', jamos:['ㄴ','ㅚ']},
  {eng:'heart', hangul:'심장', roman:'simjang', jamos:['ㅅ','ㅣ','ㅁ','ㅈ','ㅏ','ㅇ']},
  {eng:'blood', hangul:'피', roman:'pi', jamos:['ㅍ','ㅣ']},
  {eng:'bone', hangul:'뼈', roman:'ppyeo', jamos:['ㅃ','ㅕ']},
  {eng:'skin', hangul:'피부', roman:'pibu', jamos:['ㅍ','ㅣ','ㅂ','ㅜ']},
  {eng:'body', hangul:'몸', roman:'mom', jamos:['ㅁ','ㅗ','ㅁ']},
  {eng:'mind', hangul:'마음', roman:'ma-eum', jamos:['ㅁ','ㅏ','ㅇ','ㅡ','ㅁ']},
  {eng:'soul', hangul:'영혼', roman:'yeonghon', jamos:['ㅇ','ㅕ','ㅇ','ㅎ','ㅗ','ㄴ']},
  {eng:'emotion', hangul:'감정', roman:'gamjeong', jamos:['ㄱ','ㅏ','ㅁ','ㅈ','ㅓ','ㅇ']},
  {eng:'dream', hangul:'꿈', roman:'kkum', jamos:['ㄲ','ㅜ','ㅁ']},
  {eng:'memory', hangul:'기억', roman:'gieok', jamos:['ㄱ','ㅣ','ㅇ','ㅓ','ㄱ']},
  {eng:'past', hangul:'과거', roman:'gwageo', jamos:['ㄱ','ㅗ','ㅏ','ㄱ','ㅓ']},
  {eng:'future', hangul:'미래', roman:'mirae', jamos:['ㅁ','ㅣ','ㄹ','ㅐ']},
  {eng:'present', hangul:'현재', roman:'hyeonjae', jamos:['ㅎ','ㅕ','ㄴ','ㅈ','ㅐ']},
  {eng:'history', hangul:'역사', roman:'yeoksa', jamos:['ㅇ','ㅕ','ㄱ','ㅅ','ㅏ']},
  {eng:'science', hangul:'과학', roman:'gwahak', jamos:['ㄱ','ㅗ','ㅏ','ㅎ','ㅏ','ㄱ']},
  {eng:'art', hangul:'미술', roman:'misul', jamos:['ㅁ','ㅣ','ㅅ','ㅜ','ㄹ']},
  {eng:'music', hangul:'음악', roman:'eumak', jamos:['ㅇ','ㅡ','ㅁ','ㅏ','ㄱ']},
  {eng:'sport', hangul:'운동', roman:'undong', jamos:['ㅇ','ㅜ','ㄴ','ㄷ','ㅗ','ㅇ']},
  {eng:'soccer', hangul:'축구', roman:'chukgu', jamos:['ㅊ','ㅜ','ㄱ','ㄱ','ㅜ']},
  {eng:'basketball', hangul:'농구', roman:'nonggu', jamos:['ㄴ','ㅗ','ㅇ','ㄱ','ㅜ']},
  {eng:'baseball', hangul:'야구', roman:'yagu', jamos:['ㅇ','ㅑ','ㄱ','ㅜ']},
  {eng:'volleyball', hangul:'배구', roman:'baegu', jamos:['ㅂ','ㅐ','ㄱ','ㅜ']},
  {eng:'tennis', hangul:'테니스', roman:'teniseu', jamos:['ㅌ','ㅔ','ㄴ','ㅣ','ㅅ','ㅡ']},
  {eng:'badminton', hangul:'배드민턴', roman:'baedeuminteon', jamos:['ㅂ','ㅐ','ㄷ','ㅡ','ㅁ','ㅣ','ㄴ','ㅌ','ㅓ','ㄴ']},
  {eng:'swimming', hangul:'수영', roman:'suyeong', jamos:['ㅅ','ㅜ','ㅇ','ㅕ','ㅇ']},
  {eng:'running', hangul:'달리기', roman:'dalligi', jamos:['ㄷ','ㅏ','ㄹ','ㄹ','ㅣ','ㄱ','ㅣ']},
  {eng:'hiking', hangul:'등산', roman:'deungsan', jamos:['ㄷ','ㅡ','ㅇ','ㅅ','ㅏ','ㄴ']},
  {eng:'game', hangul:'게임', roman:'geim', jamos:['ㄱ','ㅔ','ㅇ','ㅣ','ㅁ']},
  {eng:'toy', hangul:'장난감', roman:'jangnangam', jamos:['ㅈ','ㅏ','ㅇ','ㄴ','ㅏ','ㄴ','ㄱ','ㅏ','ㅁ']},
  {eng:'paper', hangul:'종이', roman:'jong-i', jamos:['ㅈ','ㅗ','ㅇ','ㅇ','ㅣ']},
  {eng:'pen', hangul:'펜', roman:'pen', jamos:['ㅍ','ㅔ','ㄴ']},
  {eng:'scissors', hangul:'가위', roman:'gawi', jamos:['ㄱ','ㅏ','ㅇ','ㅜ','ㅣ']},
  {eng:'glue', hangul:'풀', roman:'pul', jamos:['ㅍ','ㅜ','ㄹ']},
  {eng:'stapler', hangul:'스테이플러', roman:'seuteipeulleo', jamos:['ㅅ','ㅡ','ㅌ','ㅔ','ㅇ','ㅣ','ㅍ','ㅡ','ㄹ','ㄹ','ㅓ']},
  {eng:'ruler', hangul:'자', roman:'ja', jamos:['ㅈ','ㅏ']},
  {eng:'eraser', hangul:'지우개', roman:'jiugae', jamos:['ㅈ','ㅣ','ㅇ','ㅜ','ㄱ','ㅐ']},
  {eng:'calendar', hangul:'달력', roman:'dallyeok', jamos:['ㄷ','ㅏ','ㄹ','ㄹ','ㅕ','ㄱ']},
  {eng:'diary', hangul:'일기', roman:'ilgi', jamos:['ㅇ','ㅣ','ㄹ','ㄱ','ㅣ']},
  {eng:'photo', hangul:'사진', roman:'sajin', jamos:['ㅅ','ㅏ','ㅈ','ㅣ','ㄴ']},
  {eng:'map', hangul:'지도', roman:'jido', jamos:['ㅈ','ㅣ','ㄷ','ㅗ']},
  {eng:'flag', hangul:'깃발', roman:'gitbal', jamos:['ㄱ','ㅣ','ㅅ','ㅂ','ㅏ','ㄹ']},
  {eng:'bell', hangul:'종', roman:'jong', jamos:['ㅈ','ㅗ','ㅇ']},
  {eng:'gift', hangul:'선물', roman:'seonmul', jamos:['ㅅ','ㅓ','ㄴ','ㅁ','ㅜ','ㄹ']},
  {eng:'candle', hangul:'초', roman:'cho', jamos:['ㅊ','ㅗ']},
  {eng:'fireworks', hangul:'불꽃', roman:'bulkkot', jamos:['ㅂ','ㅜ','ㄹ','ㄲ','ㅗ','ㅊ']},
  {eng:'light bulb', hangul:'전구', roman:'jeongu', jamos:['ㅈ','ㅓ','ㄴ','ㄱ','ㅜ']},
  {eng:'battery', hangul:'건전지', roman:'geonjeonji', jamos:['ㄱ','ㅓ','ㄴ','ㅈ','ㅓ','ㄴ','ㅈ','ㅣ']},
  {eng:'electricity', hangul:'전기', roman:'jeongi', jamos:['ㅈ','ㅓ','ㄴ','ㄱ','ㅣ']},
  {eng:'gas', hangul:'가스', roman:'gaseu', jamos:['ㄱ','ㅏ','ㅅ','ㅡ']},
  {eng:'power', hangul:'힘', roman:'him', jamos:['ㅎ','ㅣ','ㅁ']},
  {eng:'speed', hangul:'속도', roman:'sokdo', jamos:['ㅅ','ㅗ','ㄱ','ㄷ','ㅗ']},
  {eng:'direction', hangul:'방향', roman:'banghyang', jamos:['ㅂ','ㅏ','ㅇ','ㅎ','ㅑ','ㅇ']}
];

const JAMO_ROMANIZATION = {
  'ㄱ':'g', 'ㄴ':'n', 'ㄷ':'d', 'ㄹ':'r/l', 'ㅁ':'m', 'ㅂ':'b', 'ㅅ':'s', 'ㅇ':'ng', 'ㅈ':'j', 'ㅊ':'ch', 'ㅋ':'k', 'ㅌ':'t', 'ㅍ':'p', 'ㅎ':'h',
  'ㄲ':'kk', 'ㄸ':'tt', 'ㅃ':'pp', 'ㅆ':'ss', 'ㅉ':'jj',
  'ㅏ':'a', 'ㅑ':'ya', 'ㅓ':'eo', 'ㅕ':'yeo', 'ㅗ':'o', 'ㅛ':'yo', 'ㅜ':'u', 'ㅠ':'yu', 'ㅡ':'eu', 'ㅣ':'i',
  'ㅐ':'ae', 'ㅔ':'e', 'ㅘ':'wa', 'ㅙ':'wae', 'ㅚ':'oe', 'ㅝ':'wo', 'ㅞ':'we', 'ㅟ':'wi', 'ㅢ':'ui'
};

let current = null;
let slots = [];

const synth = window.speechSynthesis;

const englishEl = document.getElementById('english');
const targetEl = document.getElementById('targetHangul');
const slotsEl = document.getElementById('slots');
const tilesEl = document.getElementById('tiles');
const feedbackEl = document.getElementById('feedback');
const decompositionEl = document.getElementById('decomposition');
const audioBtn = document.getElementById('audioBtn');
const nextWordBtn = document.getElementById('nextWordBtn');

function speakHangul(text) {
  if (synth && text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.75;
    synth.speak(utterance);
  }
}

function init(){
  const randomIdx = Math.floor(Math.random() * WORDS.length);
  loadWord(randomIdx);
  audioBtn.addEventListener('click', () => {
    if (current) {
      speakHangul(current.hangul);
    }
  });
  nextWordBtn.addEventListener('click', () => {
    const randomIdx = Math.floor(Math.random() * WORDS.length);
    loadWord(randomIdx);
  });
}

function loadWord(idx){
  current = JSON.parse(JSON.stringify(WORDS[idx]));
  englishEl.textContent = current.eng;
  targetEl.innerHTML = `${current.hangul} <span style="font-size:20px; color:#888;">(${current.roman})</span>`;

  slots = [];
  slotsEl.innerHTML = '';
  const jamoCount = current.jamos.length;
  for(let i=0;i<jamoCount;i++){
    const s = {index:i, jamos:[]};
    slots.push(s);
    const div = document.createElement('div');
    div.className = 'slot';
    div.dataset.index = i;
    div.addEventListener('click', ()=>{
      if(s.jamos.length){
        const removed = s.jamos.pop();
        const tileButtons = Array.from(tilesEl.querySelectorAll('.tile'));
        const tileBtn = tileButtons.find(t=>t.dataset.jamo===removed && t.dataset.locked==='true');
        if(tileBtn) tileBtn.classList.remove('locked'), tileBtn.dataset.locked='false';
        renderSlots();
        renderDecomposition();
      }
    });
    slotsEl.appendChild(div);
  }

  const pool = shuffle([...current.jamos]);
  tilesEl.innerHTML = '';
  pool.forEach(j=>{
    const roman = JAMO_ROMANIZATION[j] || '';
    const t = document.createElement('div');
    t.className = 'tile';
    t.innerHTML = `<span>${j}</span><span class="tile-roman">${roman}</span>`;
    t.dataset.jamo = j;
    t.dataset.locked = 'false';
    t.addEventListener('click', ()=>onTileClick(t));
    tilesEl.appendChild(t);
  });

  renderSlots();
  renderDecomposition();
  feedbackEl.textContent = 'Press the tiles to fill the slots.';
  
  speakHangul(current.hangul);
}

function onTileClick(tileEl){
  if(tileEl.dataset.locked==='true') return;
  const targetSlot = slots.find(s=>s.jamos.length===0);
  if(!targetSlot) return;
  targetSlot.jamos.push(tileEl.dataset.jamo);
  tileEl.classList.add('locked');
  tileEl.dataset.locked='true';
  renderSlots();
  renderDecomposition();
}

function renderSlots(){
  Array.from(slotsEl.children).forEach((div,i)=>{
    const s = slots[i];
    if(s.jamos.length){
      div.classList.add('filled');
      div.textContent = s.jamos.join('');
    } else {
      div.classList.remove('filled');
      div.textContent = '';
    }
  });
}

function renderDecomposition(){
  const seq = slots.flatMap(s=>s.jamos);
  if(seq.length===0){ decompositionEl.textContent = 'Combine the tiles to see the composition here.'; return }
  decompositionEl.textContent = seq.join(' + ') + ' = ' + current.hangul;
}

document.getElementById('checkBtn').addEventListener('click', ()=>{
  const seq = slots.flatMap(s=>s.jamos);
  if(seq.join('') === current.jamos.join('')){
    feedbackEl.textContent = 'Correct! 🎉';
    feedbackEl.style.color = 'green';
    speakHangul(current.hangul);
  } else {
    feedbackEl.textContent = 'Not quite. Check your tiles again.';
    feedbackEl.style.color = 'crimson';
  }
});

function shuffle(a){
  const ar = [...a];
  for(let i=ar.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[ar[i],ar[j]]=[ar[j],ar[i]];
  }
  return ar;
}

init();