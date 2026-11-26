// 40 bài bổ sung (10 bài mỗi cấp), viết ở dạng văn bản gọn rồi được data.js đọc.
// Cú pháp:
//   # cấp | mã bài | Tiêu đề | Chủ đề tiếng Việt
//   Tên: câu tiếng Anh | nghĩa tiếng Việt (chỉ cần cho lớp 1–5)
//   ?mc câu hỏi | gợi ý tiếng Việt | đáp án ĐÚNG ; sai ; sai
//   ?reply câu nói | gợi ý | đáp lại ĐÚNG ; sai ; sai
//   ?gap câu có ___ | gợi ý | từ ĐÚNG ; sai ; sai
//   ?order số câu
export const MORE = `
# l1 | l1-family | My family | Gia đình
Ben: Who's that? | Đó là ai?
Lucy: That's my mother. | Đó là mẹ mình.
Ben: And who's that man? | Còn người đàn ông kia là ai?
Lucy: He's my father. | Đó là bố mình.
Ben: Is that your brother? | Kia là anh trai bạn à?
Lucy: Yes. He's ten. | Đúng rồi. Anh ấy mười tuổi.
?mc Who is the woman? | Người phụ nữ là ai? | Lucy's mother. ; Lucy's sister. ; Lucy's teacher.
?mc How old is Lucy's brother? | Anh trai Lucy mấy tuổi? | Ten. ; Eight. ; Six.
?reply Who's that man? | Chọn câu trả lời đúng | He's my father. ; She's my mother. ; It's a pen.
?gap ___ my father. | Điền từ còn thiếu | He's ; She's ; It's
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-toys | My toys | Đồ chơi
Mai: I have a new toy. | Mình có đồ chơi mới.
Nam: What is it? | Nó là gì thế?
Mai: It's a robot. | Đó là một con rô-bốt.
Nam: Wow! It's big. What colour is it? | Ồ! To quá. Nó màu gì?
Mai: It's red and white. | Nó màu đỏ và trắng.
Nam: I have a ball. Let's play! | Mình có quả bóng. Cùng chơi nhé!
?mc What is Mai's new toy? | Đồ chơi mới của Mai là gì? | A robot. ; A doll. ; A car.
?mc What colour is the robot? | Rô-bốt màu gì? | Red and white. ; Blue and white. ; Black.
?mc What does Nam have? | Nam có gì? | A ball. ; A kite. ; A robot.
?gap I ___ a ball. | Điền từ còn thiếu | have ; has ; am
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-zoo | At the zoo | Ở sở thú
Tom: Look! What's that animal? | Nhìn kìa! Con vật kia là gì?
Dad: It's an elephant. | Đó là con voi.
Tom: It's very big! | Nó to quá!
Dad: Yes. And look at the monkeys. | Ừ. Còn nhìn mấy con khỉ kìa.
Tom: They're funny. I like monkeys. | Chúng buồn cười quá. Con thích khỉ.
Dad: Me too! | Bố cũng vậy!
?mc What big animal do they see? | Họ thấy con vật to nào? | An elephant. ; A tiger. ; A lion.
?mc What animal does Tom like? | Tom thích con vật nào? | Monkeys. ; Elephants. ; Birds.
?reply What's that animal? | Chọn câu trả lời đúng | It's an elephant. ; I like it. ; Yes, it is.
?gap They ___ funny. | Điền từ còn thiếu | are ; is ; am
?order 3 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-food | Food I like | Món ăn yêu thích
Mum: Are you hungry, Nam? | Con đói chưa, Nam?
Nam: Yes, I am. | Dạ, con đói rồi.
Mum: Do you want some rice? | Con muốn ăn cơm không?
Nam: No, thank you. I want some bread, please. | Dạ không ạ. Con muốn ăn bánh mì.
Mum: OK. And a glass of milk? | Được. Thêm một cốc sữa nhé?
Nam: Yes, please! | Dạ vâng!
?mc What does Nam want to eat? | Nam muốn ăn gì? | Bread. ; Rice. ; Noodles.
?mc What does he want to drink? | Bạn ấy muốn uống gì? | Milk. ; Water. ; Juice.
?reply Are you hungry? | Chọn câu trả lời đúng | Yes, I am. ; Yes, it is. ; I'm Nam.
?gap I want ___ bread, please. | Điền từ còn thiếu | some ; a ; an
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-class | In the classroom | Trong lớp học
Miss Hoa: Good morning, class. | Chào buổi sáng cả lớp.
Mai: Good morning, Miss Hoa. | Chúng em chào cô Hoa ạ.
Miss Hoa: Sit down, please. Open your books. | Mời các em ngồi. Mở sách ra nào.
Tom: May I come in? | Em vào lớp được không ạ?
Miss Hoa: Yes, come in, Tom. | Được, em vào đi Tom.
Tom: Thank you. | Em cảm ơn cô.
?mc What time of day is it? | Bây giờ là buổi nào? | Morning. ; Evening. ; Night.
?mc What does Miss Hoa say? | Cô Hoa nói gì? | Open your books. ; Close the door. ; Stand up.
?reply May I come in? | Chọn câu trả lời đúng | Yes, come in. ; Good morning. ; I'm fine.
?gap ___ down, please. | Điền từ còn thiếu | Sit ; Sits ; Sitting
?order 3 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-weather | The weather | Thời tiết
Linda: What's the weather like today? | Hôm nay thời tiết thế nào?
Ben: It's sunny and hot. | Trời nắng và nóng.
Linda: Let's go to the park! | Mình ra công viên đi!
Ben: Yes! Can I take my kite? | Ừ! Mình mang diều theo được không?
Linda: Sure. It's windy too. | Được chứ. Trời cũng có gió nữa.
Ben: Great! | Tuyệt!
?mc What's the weather like? | Thời tiết thế nào? | Sunny and hot. ; Rainy and cold. ; Snowy.
?mc Where do they want to go? | Các bạn muốn đi đâu? | To the park. ; To school. ; To the zoo.
?mc What does Ben want to take? | Ben muốn mang theo gì? | His kite. ; His ball. ; His bike.
?gap It's sunny ___ hot. | Điền từ còn thiếu | and ; or ; but
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-house | My house | Ngôi nhà của em
Mai: Where's Grandma? | Bà đâu rồi?
Mum: She's in the kitchen. | Bà ở trong bếp.
Mai: Where's my cat? | Con mèo của con đâu ạ?
Mum: It's under the bed. | Nó ở dưới gầm giường.
Mai: Where's the bed? | Giường ở đâu ạ?
Mum: In your bedroom, of course! | Trong phòng ngủ của con chứ đâu!
?mc Where is Grandma? | Bà ở đâu? | In the kitchen. ; In the garden. ; In the bedroom.
?mc Where is the cat? | Con mèo ở đâu? | Under the bed. ; On the bed. ; In the kitchen.
?reply Where's Grandma? | Chọn câu trả lời đúng | She's in the kitchen. ; He's my father. ; It's a cat.
?gap The cat is ___ the bed. | Điền từ còn thiếu | under ; at ; of
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-count | How many? | Đếm số
Nam: How many pencils do you have? | Bạn có bao nhiêu bút chì?
Linda: I have five pencils. | Mình có năm cái bút chì.
Nam: How many books do you have? | Bạn có bao nhiêu quyển sách?
Linda: I have three books. | Mình có ba quyển sách.
Nam: Can I have one pencil, please? | Cho mình xin một cái bút chì nhé?
Linda: Here you are. | Của bạn đây.
?mc How many pencils does Linda have? | Linda có bao nhiêu bút chì? | Five. ; Three. ; Four.
?mc How many books does she have? | Bạn ấy có bao nhiêu quyển sách? | Three. ; Five. ; Two.
?reply Can I have one pencil, please? | Chọn câu trả lời đúng | Here you are. ; I have five. ; Yes, I am.
?gap How ___ books do you have? | Điền từ còn thiếu | many ; much ; old
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-birthday | Happy birthday! | Sinh nhật
Ben: Happy birthday, Mai! | Chúc mừng sinh nhật Mai!
Mai: Thank you, Ben. | Cảm ơn Ben.
Ben: This is for you. | Cái này tặng bạn.
Mai: Oh, a doll! It's lovely. | Ôi, một con búp bê! Đẹp quá.
Ben: How old are you now? | Giờ bạn bao nhiêu tuổi rồi?
Mai: I'm seven. Let's eat some cake! | Mình bảy tuổi. Cùng ăn bánh nào!
?mc What is Ben's present? | Quà của Ben là gì? | A doll. ; A robot. ; A book.
?mc How old is Mai now? | Mai giờ mấy tuổi? | Seven. ; Six. ; Eight.
?reply Happy birthday, Mai! | Chọn câu trả lời đúng | Thank you. ; Goodbye. ; I'm fine.
?gap This ___ for you. | Điền từ còn thiếu | is ; are ; am
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l1 | l1-can | I can swim | Khả năng của em
Linda: Can you swim, Tom? | Tom ơi, bạn biết bơi không?
Tom: Yes, I can. | Có, mình biết.
Linda: Can you ride a bike? | Bạn biết đi xe đạp không?
Tom: No, I can't. | Không, mình không biết.
Linda: I can help you! | Mình giúp bạn nhé!
Tom: Thank you, Linda! | Cảm ơn Linda!
?mc Can Tom swim? | Tom biết bơi không? | Yes, he can. ; No, he can't. ; We don't know.
?mc What can't Tom do? | Tom không biết làm gì? | Ride a bike. ; Swim. ; Sing.
?reply Can you swim? | Chọn câu trả lời đúng | Yes, I can. ; Yes, I am. ; Yes, it is.
?gap I ___ ride a bike. | Điền từ còn thiếu | can't ; don't ; isn't
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-routine | My day | Một ngày của em
Linda: What time do you get up, Nam? | Nam dậy lúc mấy giờ?
Nam: I get up at six o'clock. | Mình dậy lúc sáu giờ.
Linda: What do you do after that? | Sau đó bạn làm gì?
Nam: I have breakfast and go to school at half past six. | Mình ăn sáng và đi học lúc sáu rưỡi.
Linda: How do you go to school? | Bạn đi học bằng gì?
Nam: I go by bike. | Mình đi xe đạp.
?mc What time does Nam get up? | Nam dậy lúc mấy giờ? | At six o'clock. ; At seven o'clock. ; At half past six.
?mc When does he go to school? | Bạn ấy đi học lúc nào? | At half past six. ; At six o'clock. ; At seven o'clock.
?mc How does Nam go to school? | Nam đi học bằng gì? | By bike. ; On foot. ; By bus.
?reply What time do you get up? | Chọn câu trả lời đúng | At six o'clock. ; By bike. ; Yes, I do.
?gap I ___ breakfast at six fifteen. | Điền từ còn thiếu | have ; has ; having
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-subjects | School subjects | Môn học
Tom: What subjects do you have today? | Hôm nay bạn học môn gì?
Mai: I have Maths, Vietnamese and English. | Mình học Toán, Tiếng Việt và Tiếng Anh.
Tom: What's your favourite subject? | Môn học yêu thích của bạn là gì?
Mai: English. I like reading stories. | Tiếng Anh. Mình thích đọc truyện.
Tom: I like Art because I love drawing. | Mình thích Mĩ thuật vì mình mê vẽ.
Mai: Cool! | Hay đấy!
?mc How many subjects does Mai have today? | Hôm nay Mai học mấy môn? | Three. ; Two. ; Four.
?mc What is Mai's favourite subject? | Môn yêu thích của Mai là gì? | English. ; Maths. ; Art.
?mc Why does Tom like Art? | Vì sao Tom thích Mĩ thuật? | He loves drawing. ; He loves singing. ; He likes stories.
?reply What's your favourite subject? | Chọn câu trả lời đúng | English. ; On Monday. ; At school.
?gap I like Art ___ I love drawing. | Điền từ còn thiếu | because ; but ; so
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-jobs | Jobs | Nghề nghiệp
Ben: What does your father do, Mai? | Bố bạn làm nghề gì, Mai?
Mai: He's a doctor. He works in a hospital. | Bố mình là bác sĩ. Bố làm việc ở bệnh viện.
Ben: What about your mother? | Còn mẹ bạn thì sao?
Mai: She's a teacher at a primary school. | Mẹ mình là giáo viên ở trường tiểu học.
Ben: What do you want to be in the future? | Sau này bạn muốn làm nghề gì?
Mai: I want to be a pilot. | Mình muốn làm phi công.
?mc What does Mai's father do? | Bố Mai làm nghề gì? | He's a doctor. ; He's a teacher. ; He's a pilot.
?mc Where does her mother work? | Mẹ bạn ấy làm việc ở đâu? | At a primary school. ; In a hospital. ; At an airport.
?mc What does Mai want to be? | Mai muốn làm nghề gì? | A pilot. ; A doctor. ; A singer.
?reply What does your father do? | Chọn câu trả lời đúng | He's a doctor. ; He's forty. ; He's at home.
?gap He ___ in a hospital. | Điền từ còn thiếu | works ; work ; working
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-directions | Where's the post office? | Hỏi đường
Tom: Excuse me. Where's the post office? | Xin lỗi. Bưu điện ở đâu ạ?
Officer: Go straight ahead. Then turn left at the corner. | Đi thẳng. Rồi rẽ trái ở góc đường.
Tom: Is it near the supermarket? | Nó có gần siêu thị không ạ?
Officer: Yes. It's next to the supermarket. | Có. Nó ở cạnh siêu thị.
Tom: Thank you very much. | Cảm ơn chú nhiều ạ.
Officer: You're welcome. | Không có gì.
?mc Where does Tom want to go? | Tom muốn đi đâu? | The post office. ; The supermarket. ; The park.
?mc Where should he turn? | Bạn ấy phải rẽ ở đâu? | Left at the corner. ; Right at the corner. ; Left at the bank.
?mc Where is the post office? | Bưu điện ở đâu? | Next to the supermarket. ; Behind the school. ; Opposite the park.
?reply Thank you very much. | Chọn câu trả lời đúng | You're welcome. ; Go straight ahead. ; Yes, it is.
?gap Turn ___ at the corner. | Điền từ còn thiếu | left ; leave ; lift
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-tet | Tet holiday | Tết
Linda: What do you do at Tet, Nam? | Bạn làm gì vào dịp Tết, Nam?
Nam: I visit my grandparents and get lucky money. | Mình đi thăm ông bà và được lì xì.
Linda: What do you eat? | Bạn ăn gì?
Nam: We eat banh chung. It's delicious. | Nhà mình ăn bánh chưng. Ngon lắm.
Linda: Do you decorate your house? | Nhà bạn có trang trí không?
Nam: Yes, we do. We buy peach flowers. | Có. Nhà mình mua hoa đào.
?mc Who does Nam visit at Tet? | Tết Nam đi thăm ai? | His grandparents. ; His teacher. ; His friends.
?mc What does Nam get? | Nam được nhận gì? | Lucky money. ; New books. ; A toy.
?mc What flowers do they buy? | Nhà bạn ấy mua hoa gì? | Peach flowers. ; Roses. ; Sunflowers.
?reply Do you decorate your house? | Chọn câu trả lời đúng | Yes, we do. ; Yes, we are. ; It's delicious.
?gap We ___ banh chung at Tet. | Điền từ còn thiếu | eat ; eats ; eating
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-yesterday | Last Sunday | Chủ nhật vừa rồi
Mai: Where were you last Sunday, Tom? | Chủ nhật vừa rồi bạn ở đâu, Tom?
Tom: I was at the beach with my family. | Mình ở bãi biển với gia đình.
Mai: What did you do there? | Bạn đã làm gì ở đó?
Tom: I played volleyball and built a sandcastle. | Mình chơi bóng chuyền và xây lâu đài cát.
Mai: Was the weather nice? | Thời tiết có đẹp không?
Tom: Yes, it was sunny and warm. | Có, trời nắng và ấm.
?mc Where was Tom last Sunday? | Chủ nhật vừa rồi Tom ở đâu? | At the beach. ; At school. ; At the zoo.
?mc What did Tom build? | Tom đã xây gì? | A sandcastle. ; A house. ; A robot.
?mc What was the weather like? | Thời tiết thế nào? | Sunny and warm. ; Cold and rainy. ; Windy.
?reply Was the weather nice? | Chọn câu trả lời đúng | Yes, it was. ; Yes, it is. ; Yes, I did.
?gap I ___ volleyball last Sunday. | Điền từ còn thiếu | played ; play ; playing
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-phone | A phone call | Gọi điện rủ bạn
Ben: Hello, this is Ben. Can I speak to Linda, please? | A lô, mình là Ben. Cho mình nói chuyện với Linda được không?
Linda: Hi, Ben. It's me. | Chào Ben. Mình đây.
Ben: Would you like to go to the cinema tomorrow? | Mai bạn có muốn đi xem phim không?
Linda: I'd love to. What time? | Mình rất thích. Mấy giờ?
Ben: At four o'clock in the afternoon. | Lúc bốn giờ chiều.
Linda: OK. See you tomorrow! | Được. Mai gặp nhé!
?mc Where does Ben want to go? | Ben muốn đi đâu? | To the cinema. ; To the park. ; To the library.
?mc When will they go? | Khi nào các bạn đi? | Tomorrow at 4 p.m. ; Today at 4 p.m. ; Tomorrow morning.
?reply Would you like to go to the cinema? | Chọn câu trả lời đúng | I'd love to. ; Yes, I like. ; It's four o'clock.
?gap Can I ___ to Linda, please? | Điền từ còn thiếu | speak ; say ; tell
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-friend | My best friend | Bạn thân của em
Mum: Who is your best friend, Mai? | Bạn thân của con là ai, Mai?
Mai: Her name is Lan. | Bạn ấy tên là Lan.
Mum: What does she look like? | Bạn ấy trông thế nào?
Mai: She's tall and she has long black hair. | Bạn ấy cao và có mái tóc đen dài.
Mum: What is she like? | Tính bạn ấy thế nào?
Mai: She's very kind and funny. | Bạn ấy rất tốt bụng và vui tính.
?mc What's Mai's best friend's name? | Bạn thân của Mai tên gì? | Lan. ; Linda. ; Hoa.
?mc What does Lan look like? | Lan trông thế nào? | Tall with long black hair. ; Short with short hair. ; Tall with brown hair.
?mc What is Lan like? | Tính cách Lan thế nào? | Kind and funny. ; Shy and quiet. ; Lazy.
?reply What does she look like? | Chọn câu trả lời đúng | She's tall. ; She's kind. ; She likes books.
?gap She ___ long black hair. | Điền từ còn thiếu | has ; have ; is
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-hobby | Free time | Thời gian rảnh
Tom: What do you like doing in your free time? | Lúc rảnh bạn thích làm gì?
Nam: I like playing chess. | Mình thích chơi cờ vua.
Tom: How often do you play? | Bạn có hay chơi không?
Nam: Twice a week, with my grandfather. | Hai lần một tuần, với ông mình.
Tom: I like collecting stamps. | Mình thích sưu tầm tem.
Nam: That's interesting! | Thú vị đấy!
?mc What does Nam like doing? | Nam thích làm gì? | Playing chess. ; Collecting stamps. ; Playing football.
?mc How often does he play? | Bạn ấy chơi bao lâu một lần? | Twice a week. ; Every day. ; Once a month.
?mc Who does Nam play with? | Nam chơi với ai? | His grandfather. ; Tom. ; His sister.
?reply How often do you play? | Chọn câu trả lời đúng | Twice a week. ; With my grandfather. ; Yes, I do.
?gap I like ___ stamps. | Điền từ còn thiếu | collecting ; collect ; collects
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l2 | l2-pet | My pet | Thú cưng
Lucy: Do you have a pet, Nam? | Nam có nuôi thú cưng không?
Nam: Yes, I have a dog. His name is Lucky. | Có, mình nuôi một con chó. Nó tên là Lucky.
Lucy: What does he eat? | Nó ăn gì?
Nam: He eats meat and rice. He also loves bones. | Nó ăn thịt và cơm. Nó cũng mê xương.
Lucy: Who takes care of him? | Ai chăm sóc nó?
Nam: I walk him every evening, and my sister gives him a bath on Sundays. | Mình dắt nó đi dạo mỗi tối, còn chị mình tắm cho nó vào Chủ nhật.
?mc What is the dog's name? | Con chó tên là gì? | Lucky. ; Lucy. ; Bones.
?mc What does the dog eat? | Con chó ăn gì? | Meat and rice. ; Fish and bread. ; Vegetables.
?mc Who gives the dog a bath? | Ai tắm cho con chó? | Nam's sister. ; Nam. ; Nam's mother.
?reply Do you have a pet? | Chọn câu trả lời đúng | Yes, I have a dog. ; Yes, I am a dog. ; He eats meat.
?gap I walk him ___ evening. | Điền từ còn thiếu | every ; all ; each of
?order 4 | Sắp xếp lời thoại đúng thứ tự

# l3 | l3-restaurant | At a restaurant | Gọi món ở nhà hàng
Waiter: Good evening. Are you ready to order?
Linda: Yes. I'd like the chicken noodle soup, please.
Waiter: And what would you like to drink?
Linda: An orange juice, please. Does the soup come with bread?
Waiter: Yes, it does. Anything else?
Linda: No, that's all. Thank you.
?mc What does Linda order to eat? | | Chicken noodle soup. ; Beef noodle soup. ; Fried rice.
?mc What would she like to drink? | | An orange juice. ; A glass of water. ; A cup of tea.
?mc What comes with the soup? | | Bread. ; Rice. ; Salad.
?reply Are you ready to order? | | Yes. I'd like the soup, please. ; Yes, I'm ready to go. ; No, it doesn't.
?gap What would you like ___ drink? | | to ; for ; of
?order 4

# l3 | l3-health | A healthy life | Sống khỏe
Ben: You look tired, Nam. Are you OK?
Nam: I stayed up late playing games last night.
Ben: You should go to bed earlier. Teenagers need about nine hours of sleep.
Nam: I know. I also eat too much fast food.
Ben: Try to eat more vegetables and do some exercise every day.
Nam: Thanks. I'll start jogging tomorrow.
?mc Why is Nam tired? | | He stayed up late playing games. ; He ran a marathon. ; He studied all night.
?mc How much sleep do teenagers need? | | About nine hours. ; About six hours. ; About twelve hours.
?mc What will Nam start doing? | | Jogging. ; Swimming. ; Cooking.
?reply You look tired. Are you OK? | | I stayed up late last night. ; Yes, I look. ; I'll be OK yesterday.
?gap You ___ go to bed earlier. | | should ; would ; must to
?order 4

# l3 | l3-festival | Festivals | Lễ hội
Mai: Have you heard of the Mid-Autumn Festival, Tom?
Tom: Yes, but I don't know much about it. When is it?
Mai: It's on the fifteenth day of the eighth lunar month.
Tom: What do people do?
Mai: Children carry lanterns, and families eat mooncakes together.
Tom: It sounds fun. I'd like to try a mooncake.
?mc When is the Mid-Autumn Festival? | | On the 15th day of the 8th lunar month. ; On the 1st day of the 1st lunar month. ; On the 15th of August.
?mc What do children carry? | | Lanterns. ; Flowers. ; Flags.
?mc What would Tom like to do? | | Try a mooncake. ; Make a lantern. ; Visit Vietnam.
?reply When is it? | | It's on the fifteenth day. ; It's in Vietnam. ; It's lanterns.
?gap Families ___ mooncakes together. | | eat ; eats ; eating
?order 4

# l3 | l3-sports | Sports day | Ngày hội thể thao
Linda: Did you take part in Sports Day yesterday?
Nam: Yes, I did. I ran in the 100-metre race.
Linda: How did you do?
Nam: I came second. Minh was faster than me.
Linda: Well done! I played in the badminton match, but we lost.
Nam: Never mind. There's always next year.
?mc Which event was Nam in? | | The 100-metre race. ; The badminton match. ; The swimming race.
?mc What position did Nam finish? | | Second. ; First. ; Third.
?mc What happened to Linda's team? | | They lost. ; They won. ; They didn't play.
?reply How did you do? | | I came second. ; I did it yesterday. ; I do sports.
?gap Minh was ___ than me. | | faster ; fast ; fastest
?order 4

# l3 | l3-doctor | At the doctor's | Đi khám bệnh
Doctor: Hello, Mai. What seems to be the problem?
Mai: I've had a sore throat and a cough for three days.
Doctor: Do you have a fever?
Mai: Yes, a little, especially at night.
Doctor: I'll give you some medicine. Take it twice a day and drink lots of warm water.
Mai: Thank you, doctor.
?mc How long has Mai been ill? | | Three days. ; Three weeks. ; One day.
?mc When is her fever worse? | | At night. ; In the morning. ; After lunch.
?mc How often should she take the medicine? | | Twice a day. ; Once a day. ; Three times a day.
?reply What seems to be the problem? | | I've had a sore throat. ; I'm a doctor. ; It's three days.
?gap Drink ___ of warm water. | | lots ; many ; much
?order 4

# l3 | l3-tech | Gadgets | Thiết bị công nghệ
Tom: Look, I got a new smartwatch for my birthday.
Mai: Cool! What can it do?
Tom: It can count my steps, check my heart rate and show messages.
Mai: Is it waterproof?
Tom: Yes, I can wear it while I'm swimming.
Mai: I think it's more useful than a normal watch.
?mc What did Tom get? | | A smartwatch. ; A smartphone. ; A tablet.
?mc What can it NOT do, according to Tom? | | Take photos. ; Count steps. ; Show messages.
?mc Can Tom swim with it? | | Yes, it's waterproof. ; No, it isn't waterproof. ; He doesn't swim.
?reply What can it do? | | It can count my steps. ; It can be blue. ; It's my birthday.
?gap It's more useful ___ a normal watch. | | than ; that ; then
?order 4

# l3 | l3-traffic | Road safety | An toàn giao thông
Mr Long: Nam, why aren't you wearing a helmet?
Nam: Sorry, Mr Long. I forgot it at home.
Mr Long: You must always wear a helmet when you ride a motorbike or an electric bike.
Nam: I will. What else should I remember?
Mr Long: Never use your phone while riding, and stop when the light is red.
Nam: I understand. Thank you.
?mc What did Nam forget? | | His helmet. ; His phone. ; His bike.
?mc When must you stop? | | When the light is red. ; When the light is green. ; When you are tired.
?mc What should you never do while riding? | | Use your phone. ; Wear a helmet. ; Look at the road.
?reply Why aren't you wearing a helmet? | | Sorry, I forgot it. ; Yes, I am. ; Because it's red.
?gap You ___ always wear a helmet. | | must ; mustn't ; don't
?order 4

# l3 | l3-shopping | Which one is better? | Chọn mua đồ
Linda: Which backpack should I buy, the blue one or the black one?
Mum: The black one is cheaper, but the blue one is bigger.
Linda: I need a lot of space for my books.
Mum: Then the bigger one is better for you.
Linda: How much is it?
Mum: It's 350,000 dong. It's a bit expensive, but it's good quality.
?mc Which backpack is cheaper? | | The black one. ; The blue one. ; They are the same.
?mc Why does Linda need a big backpack? | | For her books. ; For her clothes. ; For her lunch.
?mc How much is the blue backpack? | | 350,000 dong. ; 300,000 dong. ; 530,000 dong.
?reply Which backpack should I buy? | | The blue one is better for you. ; Yes, you should. ; I bought it.
?gap The blue one is ___ than the black one. | | bigger ; big ; biggest
?order 4

# l3 | l3-volunteer | Helping the community | Hoạt động tình nguyện
Mai: What are you doing this Saturday?
Ben: I'm going to help at the community garden. Do you want to join?
Mai: Maybe. What do volunteers do there?
Ben: We plant vegetables and give them to old people in the neighbourhood.
Mai: That's a great idea. What time does it start?
Ben: At eight. Wear old clothes, because it gets dirty!
?mc Where is Ben going to help? | | At the community garden. ; At the hospital. ; At the library.
?mc Who gets the vegetables? | | Old people in the neighbourhood. ; Students. ; Shops.
?mc Why should Mai wear old clothes? | | Because it gets dirty. ; Because it's cold. ; Because it's a party.
?reply What time does it start? | | At eight. ; On Saturday. ; In the garden.
?gap I'm going ___ help at the community garden. | | to ; for ; at
?order 4

# l3 | l3-music | Music and arts | Âm nhạc và nghệ thuật
Tom: Do you play any musical instruments, Linda?
Linda: Yes, I've played the piano since I was six.
Tom: Wow. I'd like to learn the guitar, but it seems difficult.
Linda: It isn't that hard. You just need to practise every day.
Tom: Could you recommend a good teacher?
Linda: Sure. My cousin teaches guitar at the music club.
?mc What instrument does Linda play? | | The piano. ; The guitar. ; The violin.
?mc When did she start? | | When she was six. ; Last year. ; When she was ten.
?mc Who teaches guitar? | | Linda's cousin. ; Linda's mother. ; Tom's teacher.
?reply Could you recommend a good teacher? | | Sure. My cousin teaches guitar. ; Yes, I could play. ; It isn't hard.
?gap I've played the piano ___ I was six. | | since ; for ; ago
?order 4

# l4 | l4-career | Choosing a career | Chọn nghề
Mr Long: Have you decided what you want to study at university, Mai?
Mai: Not yet. I'm interested in both medicine and computer science.
Mr Long: What are your strengths?
Mai: I'm good at biology, but I also enjoy solving problems with code.
Mr Long: You could consider biomedical engineering. It combines both fields.
Mai: I've never heard of that. I'll look it up tonight.
?mc Which fields is Mai interested in? | | Medicine and computer science. ; Law and business. ; Art and music.
?mc What is Mai good at? | | Biology. ; History. ; Physics.
?mc What does Mr Long suggest? | | Biomedical engineering. ; Teaching. ; Nursing.
?mc "I'll look it up" means Mai will… | | search for information about it. ; look at the sky. ; forget about it.
?reply Have you decided what to study? | | Not yet. I'm interested in medicine. ; Yes, I decide. ; I'm studying now.
?gap It combines ___ fields. | | both ; either ; neither
?order 4

# l4 | l4-generation | The generation gap | Khoảng cách thế hệ
Ben: My parents and I argued again last night.
Linda: What about this time?
Ben: They think I spend too much time online, but most of my homework is online now.
Linda: Maybe you could explain that to them calmly and agree on some rules.
Ben: That makes sense. If we set a time limit for games, they might trust me more.
Linda: Exactly. Communication is the key.
?mc Why did Ben argue with his parents? | | They think he spends too much time online. ; He failed a test. ; He came home late.
?mc What is Ben's point? | | Most of his homework is online. ; Games are educational. ; He needs a new laptop.
?mc What does Linda advise? | | Explain calmly and agree on rules. ; Stop using the internet. ; Ignore his parents.
?reply My parents and I argued again. | | What about this time? ; That makes sense. ; Exactly.
?gap If we set a time limit, they ___ trust me more. | | might ; must ; are
?order 4

# l4 | l4-social | Social media | Mạng xã hội
Nam: Did you see the post saying school is cancelled tomorrow?
Mai: Yes, but I'm not sure it's true. Who posted it?
Nam: An account I don't know. It's been shared thousands of times.
Mai: Being popular doesn't make it true. Let's check the school's official website.
Nam: You're right. The website says classes are on as usual.
Mai: See? We should always check information before sharing it.
?mc What did the post say? | | School is cancelled tomorrow. ; There is an exam tomorrow. ; The school has a new website.
?mc How did they check the information? | | On the school's official website. ; By asking friends. ; By sharing the post.
?mc What is the main lesson? | | Check information before sharing it. ; Share popular posts. ; Don't go to school.
?reply Did you see the post? | | Yes, but I'm not sure it's true. ; Yes, I have posted. ; No, I didn't share.
?gap It's been ___ thousands of times. | | shared ; share ; sharing
?order 4

# l4 | l4-hotel | A hotel complaint | Phàn nàn ở khách sạn
Receptionist: Good morning. How can I help you?
Tom: Hi. I'm in room 305. I'm afraid the air conditioner isn't working.
Receptionist: I'm sorry to hear that. I'll send someone to fix it right away.
Tom: Thank you. Also, I booked a room with a sea view, but my window faces the car park.
Receptionist: I apologise for the mistake. Would you like to move to room 512? It has a sea view.
Tom: Yes, that would be great.
?mc What is wrong in room 305? | | The air conditioner isn't working. ; The TV is broken. ; The shower is cold.
?mc What did Tom book? | | A room with a sea view. ; A room near the car park. ; A cheap room.
?mc What does the receptionist offer? | | To move him to room 512. ; A free breakfast. ; A refund.
?reply I'm afraid the air conditioner isn't working. | | I'm sorry to hear that. ; I'm afraid of it. ; That would be great.
?gap I'll send someone to fix it right ___. | | away ; now on ; soon as
?order 4

# l4 | l4-city | City life | Đô thị hóa
Linda: Do you think it's better to live in a city or in the countryside?
Nam: Cities offer more jobs and better hospitals, so many young people move there.
Linda: True, but cities are becoming overcrowded and polluted.
Nam: That's why the government should invest in rural areas, too.
Linda: I agree. If villages had better services, fewer people would leave.
Nam: And the cities would be less crowded.
?mc According to Nam, why do young people move to cities? | | More jobs and better hospitals. ; Cleaner air. ; Cheaper houses.
?mc What problems do cities have, according to Linda? | | Overcrowding and pollution. ; No hospitals. ; Too few jobs.
?mc What solution do they agree on? | | Investing in rural areas. ; Building more cities. ; Closing hospitals.
?reply Do you think it's better to live in a city? | | Cities offer more jobs, so… ; Yes, I live. ; I'm thinking.
?gap If villages had better services, fewer people ___ leave. | | would ; will ; are
?order 4

# l4 | l4-exam | Exam stress | Áp lực thi cử
Mai: I can't sleep. The entrance exam is only two weeks away.
Ben: I know how you feel. Have you made a study plan?
Mai: Not really. I keep jumping from one subject to another.
Ben: Try dividing your time into short sessions, with breaks in between.
Mai: That's a good idea. Anything else?
Ben: Don't forget to exercise. Even a short walk can reduce stress.
?mc When is Mai's exam? | | In two weeks. ; Tomorrow. ; In two months.
?mc What is Mai's problem when studying? | | She jumps from one subject to another. ; She has no books. ; She studies too slowly.
?mc What does Ben suggest? | | Short study sessions with breaks. ; Studying all night. ; Skipping the exam.
?mc "I know how you feel" shows that Ben is… | | sympathetic. ; angry. ; bored.
?reply Have you made a study plan? | | Not really. ; Yes, I made it tomorrow. ; I can't sleep.
?gap Even a short walk can ___ stress. | | reduce ; increase ; reducing
?order 4

# l4 | l4-space | Space exploration | Khám phá vũ trụ
Tom: Did you watch the rocket launch last night?
Linda: Yes! It's carrying a robot that will explore Mars.
Tom: Do you think humans will live on Mars one day?
Linda: Possibly, but it would be extremely difficult. There's no breathable air, and it's freezing.
Tom: Some people say we should solve problems on Earth first.
Linda: That's a fair point, but space research has also given us useful inventions, like GPS.
?mc What is the rocket carrying? | | A robot to explore Mars. ; Astronauts. ; Food for the Moon.
?mc Why would living on Mars be difficult? | | No breathable air and freezing temperatures. ; It's too hot. ; It's too far to see.
?mc Which invention does Linda mention? | | GPS. ; The telephone. ; The internet.
?reply Some people say we should solve problems on Earth first. | | That's a fair point, but… ; Yes, I solved them. ; It's freezing.
?gap Do you think humans ___ live on Mars one day? | | will ; are ; did
?order 4

# l4 | l4-tradition | Keeping traditions | Giữ gìn truyền thống
Mai: My grandmother is teaching me how to make banh chung for Tet.
Ben: That's wonderful. Isn't it easier to buy it?
Mai: Of course, but making it together keeps our family tradition alive.
Ben: I agree. In my country, fewer young people learn traditional crafts.
Mai: That's a pity. Once those skills are lost, they're hard to bring back.
Ben: Maybe schools could invite artisans to teach students.
?mc Who is teaching Mai? | | Her grandmother. ; Her teacher. ; Ben.
?mc Why does Mai make banh chung instead of buying it? | | To keep the family tradition alive. ; It's cheaper. ; The shops are closed.
?mc What does Ben suggest? | | Schools could invite artisans. ; Buy banh chung online. ; Stop celebrating Tet.
?mc "That's a pity" means Mai feels… | | sorry about it. ; happy about it. ; surprised by it.
?reply Isn't it easier to buy it? | | Of course, but… ; Yes, it isn't. ; I'm making it.
?gap Once those skills are ___, they're hard to bring back. | | lost ; lose ; losing
?order 4

# l4 | l4-energy | Renewable energy | Năng lượng tái tạo
Nam: Our school is going to put solar panels on the roof.
Linda: That's great news! How much electricity will they produce?
Nam: About forty percent of what the school uses.
Linda: Then the school will save money and reduce pollution.
Nam: Exactly. The money saved will be spent on new computers.
Linda: I hope other schools follow our example.
?mc What is the school going to install? | | Solar panels. ; Wind turbines. ; New windows.
?mc How much electricity will they produce? | | About 40% of what the school uses. ; All the school's electricity. ; About 4%.
?mc What will the saved money be spent on? | | New computers. ; A new roof. ; School trips.
?reply Our school is going to put solar panels on the roof. | | That's great news! ; Yes, it is going. ; I hope so yesterday.
?gap The money saved will ___ spent on new computers. | | be ; is ; been
?order 4

# l4 | l4-ecotour | Ecotourism | Du lịch sinh thái
Ben: I'm planning a trip to Cuc Phuong National Park. Have you been there?
Mai: Yes, last year. It's beautiful, but please follow the rules.
Ben: What rules?
Mai: Don't feed the animals, stay on the paths, and take your rubbish home with you.
Ben: That sounds reasonable. Are there guided tours?
Mai: Yes. The local guides explain how the forest is protected. I highly recommend them.
?mc When did Mai visit the park? | | Last year. ; Last week. ; She hasn't been.
?mc Which is NOT one of the rules? | | Pick some flowers. ; Stay on the paths. ; Don't feed the animals.
?mc What do the local guides explain? | | How the forest is protected. ; How to cook. ; Where to buy souvenirs.
?reply Have you been there? | | Yes, last year. ; Yes, I go there. ; No, I wasn't.
?gap I highly ___ them. | | recommend ; recommendation ; recommending
?order 4
`;
