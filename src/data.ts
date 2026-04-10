import { Lesson } from './types';

export const MOCK_LESSONS: Lesson[] = [
  // ==========================================
  // PRE STARTERS (15 UNITS)
  // ==========================================
  {
    id: 'ps-1',
    topic: 'Hello',
    level: 'Pre Starters',
    title: 'Unit 1: Hello',
    description: 'Learn how to say hello and introduce yourself.',
    vocabulary: [
      { word: 'Hello', meaning: 'Xin chào', image: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Hello' },
      { word: 'Hi', meaning: 'Chào', image: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Hi' },
      { word: 'Goodbye', meaning: 'Tạm biệt', image: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Goodbye' },
    ],
    sentences: ['Hello, I am Minh.', 'What is your name?'],
    quiz: [
      { question: 'How do you say "Xin chào"?', options: ['Goodbye', 'Hello', 'Hi'], correctAnswer: 'Hello', type: 'multiple-choice' }
    ],
    gameId: 'unit-1-game',
    speakingPrompt: 'Say: Hello, I am Minh',
    aiChatTopic: 'Greetings',
    aiIntro: "Hello! Let's learn English!",
    rewardBadge: 'Unit 1 Master'
  },
  {
    id: 'ps-2',
    topic: 'Numbers 1–10',
    level: 'Pre Starters',
    title: 'Unit 2: Numbers 1–10',
    description: 'Let\'s count from 1 to 10!',
    vocabulary: [
      { word: 'One', meaning: 'Một', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=1' },
      { word: 'Two', meaning: 'Hai', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=2' },
      { word: 'Three', meaning: 'Ba', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=3' },
      { word: 'Four', meaning: 'Bốn', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=4' },
      { word: 'Five', meaning: 'Năm', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=5' },
    ],
    sentences: ['I have one apple.', 'I have five apples.'],
    quiz: [
      { question: 'What is the number "Hai"?', options: ['One', 'Two', 'Three'], correctAnswer: 'Two', type: 'multiple-choice' },
      { question: 'Count: 1, 2, 3, ...?', options: ['Four', 'Five', 'Six'], correctAnswer: 'Four', type: 'multiple-choice' }
    ],
    aiIntro: "Hi! Let's count together!",
    aiChatTopic: 'Numbers'
  },
  {
    id: 'ps-3',
    topic: 'Colors',
    level: 'Pre Starters',
    title: 'Unit 3: Colors',
    description: 'Learn the colors of the rainbow.',
    vocabulary: [
      { word: 'Red', meaning: 'Màu đỏ', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=red&backgroundColor=ff0000' },
      { word: 'Blue', meaning: 'Màu xanh dương', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=blue&backgroundColor=0000ff' },
      { word: 'Yellow', meaning: 'Màu vàng', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=yellow&backgroundColor=ffff00' },
      { word: 'Green', meaning: 'Màu xanh lá', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=green&backgroundColor=00ff00' },
    ],
    sentences: ['It is red.', 'The sky is blue.', 'The grass is green.'],
    quiz: [
      { question: 'Which color is "Màu đỏ"?', options: ['Red', 'Blue', 'Yellow'], correctAnswer: 'Red', type: 'multiple-choice' }
    ],
    gameId: 'memory-game',
    aiIntro: "Wow! Look at all these colors!",
    aiChatTopic: 'Colors'
  },
  {
    id: 'ps-4',
    topic: 'Animals',
    level: 'Pre Starters',
    title: 'Unit 4: Animals',
    description: 'Meet cute animals!',
    vocabulary: [
      { word: 'Cat', meaning: 'Con mèo', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Cat' },
      { word: 'Dog', meaning: 'Con chó', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Dog' },
      { word: 'Bird', meaning: 'Con chim', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Bird' },
      { word: 'Fish', meaning: 'Con cá', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Fish' },
    ],
    sentences: ['This is a dog.', 'The cat is small.', 'The bird can fly.'],
    quiz: [
      { question: 'What is "Con mèo"?', options: ['Dog', 'Cat', 'Bird'], correctAnswer: 'Cat', type: 'multiple-choice' }
    ],
    aiIntro: "Do you like animals? I love them!",
    aiChatTopic: 'Animals'
  },
  {
    id: 'ps-5',
    topic: 'Toys',
    level: 'Pre Starters',
    title: 'Unit 5: Toys',
    description: 'Let\'s play with toys!',
    vocabulary: [
      { word: 'Ball', meaning: 'Quả bóng', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Ball' },
      { word: 'Doll', meaning: 'Búp bê', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Doll' },
      { word: 'Car', meaning: 'Xe hơi', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Car' },
      { word: 'Teddy bear', meaning: 'Gấu bông', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Teddy' },
    ],
    sentences: ['I have a ball.', 'The doll is pretty.', 'I like my teddy bear.'],
    quiz: [
      { question: 'What is "Quả bóng"?', options: ['Ball', 'Doll', 'Car'], correctAnswer: 'Ball', type: 'multiple-choice' }
    ],
    aiIntro: "Toys are so much fun! What's your favorite toy?",
    aiChatTopic: 'Toys'
  },
  {
    id: 'ps-6',
    topic: 'Family',
    level: 'Pre Starters',
    title: 'Unit 6: Family',
    description: 'Learn about family members.',
    vocabulary: [
      { word: 'Father', meaning: 'Bố', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Father' },
      { word: 'Mother', meaning: 'Mẹ', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mother' },
      { word: 'Brother', meaning: 'Anh/Em trai', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Brother' },
      { word: 'Sister', meaning: 'Chị/Em gái', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sister' },
    ],
    sentences: ['This is my mother.', 'I love my family.'],
    quiz: [
      { question: 'Who is "Mẹ"?', options: ['Mother', 'Father'], correctAnswer: 'Mother', type: 'multiple-choice' }
    ],
    aiIntro: "Tell me about your family!",
    aiChatTopic: 'Family'
  },
  {
    id: 'ps-7',
    topic: 'Body',
    level: 'Pre Starters',
    title: 'Unit 7: Body',
    description: 'Parts of the body.',
    vocabulary: [
      { word: 'Head', meaning: 'Đầu', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Head' },
      { word: 'Eye', meaning: 'Mắt', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eye' },
      { word: 'Nose', meaning: 'Mũi', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nose' },
      { word: 'Mouth', meaning: 'Miệng', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mouth' },
    ],
    sentences: ['Touch your nose.', 'I have two eyes.'],
    quiz: [
      { question: 'What is "Mắt"?', options: ['Eye', 'Nose', 'Ear'], correctAnswer: 'Eye', type: 'multiple-choice' }
    ],
    aiIntro: "Let's learn about our bodies!",
    aiChatTopic: 'Body'
  },
  {
    id: 'ps-8',
    topic: 'School objects',
    level: 'Pre Starters',
    title: 'Unit 8: School objects',
    description: 'Things at school.',
    vocabulary: [
      { word: 'Pen', meaning: 'Bút mực', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Pen' },
      { word: 'Book', meaning: 'Quyển sách', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Book' },
      { word: 'Bag', meaning: 'Cặp sách', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Bag' },
    ],
    sentences: ['Open your book.', 'This is my bag.'],
    quiz: [
      { question: 'What is "Quyển sách"?', options: ['Pen', 'Book', 'Bag'], correctAnswer: 'Book', type: 'multiple-choice' }
    ],
    aiIntro: "Ready for school? Let's see what's in your bag!",
    aiChatTopic: 'School'
  },
  {
    id: 'ps-9',
    topic: 'Food',
    level: 'Pre Starters',
    title: 'Unit 9: Food',
    description: 'Yummy food.',
    vocabulary: [
      { word: 'Apple', meaning: 'Quả táo', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Apple' },
      { word: 'Milk', meaning: 'Sữa', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Milk' },
      { word: 'Bread', meaning: 'Bánh mì', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Bread' },
    ],
    sentences: ['I like apples.', 'Drink your milk.'],
    quiz: [
      { question: 'What is "Quả táo"?', options: ['Apple', 'Banana', 'Orange'], correctAnswer: 'Apple', type: 'multiple-choice' }
    ],
    aiIntro: "I'm hungry! Let's talk about food!",
    aiChatTopic: 'Food'
  },
  {
    id: 'ps-10',
    topic: 'Clothes',
    level: 'Pre Starters',
    title: 'Unit 10: Clothes',
    description: 'What to wear.',
    vocabulary: [
      { word: 'Hat', meaning: 'Cái mũ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Hat' },
      { word: 'Shirt', meaning: 'Áo sơ mi', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Shirt' },
      { word: 'Shoes', meaning: 'Đôi giày', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Shoes' },
    ],
    sentences: ['Put on your hat.', 'I like your shirt.'],
    quiz: [
      { question: 'What is "Cái mũ"?', options: ['Hat', 'Shirt', 'Shoes'], correctAnswer: 'Hat', type: 'multiple-choice' }
    ],
    aiIntro: "You look great! Let's learn about clothes.",
    aiChatTopic: 'Clothes'
  },
  {
    id: 'ps-11',
    topic: 'Actions',
    level: 'Pre Starters',
    title: 'Unit 11: Actions',
    description: 'Run and jump.',
    vocabulary: [
      { word: 'Run', meaning: 'Chạy', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Run' },
      { word: 'Jump', meaning: 'Nhảy', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Jump' },
      { word: 'Swim', meaning: 'Bơi', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Swim' },
    ],
    sentences: ['I can run.', 'Can you jump?'],
    quiz: [
      { question: 'What is "Chạy"?', options: ['Run', 'Jump', 'Swim'], correctAnswer: 'Run', type: 'multiple-choice' }
    ],
    aiIntro: "Let's move! What can you do?",
    aiChatTopic: 'Actions'
  },
  {
    id: 'ps-12',
    topic: 'Daily routine',
    level: 'Pre Starters',
    title: 'Unit 12: Daily routine',
    description: 'Every day.',
    vocabulary: [
      { word: 'Wake up', meaning: 'Thức dậy', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Wake' },
      { word: 'Eat', meaning: 'Ăn', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Eat' },
      { word: 'Sleep', meaning: 'Ngủ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Sleep' },
    ],
    sentences: ['I wake up at 7.', 'I eat breakfast.'],
    quiz: [
      { question: 'What is "Ngủ"?', options: ['Wake up', 'Eat', 'Sleep'], correctAnswer: 'Sleep', type: 'multiple-choice' }
    ],
    aiIntro: "What do you do every day?",
    aiChatTopic: 'Routine'
  },
  {
    id: 'ps-13',
    topic: 'My house',
    level: 'Pre Starters',
    title: 'Unit 13: My house',
    description: 'Where I live.',
    vocabulary: [
      { word: 'House', meaning: 'Ngôi nhà', image: 'https://api.dicebear.com/7.x/icons/svg?seed=House' },
      { word: 'Living room', meaning: 'Phòng khách', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Living' },
      { word: 'Bedroom', meaning: 'Phòng ngủ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Bedroom' },
    ],
    sentences: ['This is my house.', 'I sleep in my bedroom.'],
    quiz: [
      { question: 'What is "Ngôi nhà"?', options: ['House', 'School', 'Park'], correctAnswer: 'House', type: 'multiple-choice' }
    ],
    aiIntro: "Welcome to my house! Let's explore.",
    aiChatTopic: 'House'
  },
  {
    id: 'ps-14',
    topic: 'Weather',
    level: 'Pre Starters',
    title: 'Unit 14: Weather',
    description: 'Sun and rain.',
    vocabulary: [
      { word: 'Sunny', meaning: 'Có nắng', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Sun' },
      { word: 'Rainy', meaning: 'Có mưa', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Rain' },
      { word: 'Cloudy', meaning: 'Có mây', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Cloud' },
    ],
    sentences: ['It is sunny today.', 'I like rain.'],
    quiz: [
      { question: 'What is "Có nắng"?', options: ['Sunny', 'Rainy', 'Cloudy'], correctAnswer: 'Sunny', type: 'multiple-choice' }
    ],
    aiIntro: "How's the weather today?",
    aiChatTopic: 'Weather'
  },
  {
    id: 'ps-15',
    topic: 'Simple questions',
    level: 'Pre Starters',
    title: 'Unit 15: Simple questions',
    description: 'Ask and answer.',
    vocabulary: [
      { word: 'What', meaning: 'Cái gì', image: 'https://api.dicebear.com/7.x/icons/svg?seed=What' },
      { word: 'Who', meaning: 'Ai', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Who' },
      { word: 'Where', meaning: 'Ở đâu', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Where' },
    ],
    sentences: ['What is this?', 'Who are you?', 'Where is the cat?'],
    quiz: [
      { question: 'What is "Ai"?', options: ['What', 'Who', 'Where'], correctAnswer: 'Who', type: 'multiple-choice' }
    ],
    aiIntro: "I have so many questions! Can you help me?",
    aiChatTopic: 'Questions'
  },
  // ==========================================
  // STARTERS (15 UNITS)
  // ==========================================
  {
    id: 's-16',
    topic: 'Numbers 1–20',
    level: 'Starters',
    title: 'Unit 16: Numbers 1–20',
    description: 'Count even higher!',
    vocabulary: [
      { word: 'Eleven', meaning: 'Mười một', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=11' },
      { word: 'Twelve', meaning: 'Mười hai', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=12' },
      { word: 'Twenty', meaning: 'Hai mươi', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=20' },
    ],
    sentences: ['I have twelve pens.', 'There are twenty students.'],
    quiz: [
      { question: 'What is "Mười hai"?', options: ['Eleven', 'Twelve', 'Twenty'], correctAnswer: 'Twelve', type: 'multiple-choice' }
    ],
    aiIntro: "Let's count to twenty!",
    aiChatTopic: 'Numbers'
  },
  {
    id: 's-17',
    topic: 'Describing people',
    level: 'Starters',
    title: 'Unit 17: Describing people',
    description: 'Tall and short.',
    vocabulary: [
      { word: 'Tall', meaning: 'Cao', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tall' },
      { word: 'Short', meaning: 'Thấp', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Short' },
      { word: 'Beautiful', meaning: 'Xinh đẹp', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Beautiful' },
    ],
    sentences: ['He is tall.', 'She is beautiful.'],
    quiz: [
      { question: 'What is "Cao"?', options: ['Tall', 'Short', 'Small'], correctAnswer: 'Tall', type: 'multiple-choice' }
    ],
    aiIntro: "Tell me about your friends!",
    aiChatTopic: 'People'
  },
  {
    id: 's-18',
    topic: 'Places',
    level: 'Starters',
    title: 'Unit 18: Places',
    description: 'Where to go.',
    vocabulary: [
      { word: 'Park', meaning: 'Công viên', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Park' },
      { word: 'School', meaning: 'Trường học', image: 'https://api.dicebear.com/7.x/icons/svg?seed=School' },
      { word: 'Market', meaning: 'Chợ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Market' },
    ],
    sentences: ['I go to school.', 'The park is big.'],
    quiz: [
      { question: 'What is "Trường học"?', options: ['Park', 'School', 'Market'], correctAnswer: 'School', type: 'multiple-choice' }
    ],
    aiIntro: "Where do you want to go today?",
    aiChatTopic: 'Places'
  },
  {
    id: 's-19',
    topic: 'Directions',
    level: 'Starters',
    title: 'Unit 19: Directions',
    description: 'Left and right.',
    vocabulary: [
      { word: 'Left', meaning: 'Trái', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Left' },
      { word: 'Right', meaning: 'Phải', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Right' },
      { word: 'Straight', meaning: 'Đi thẳng', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Straight' },
    ],
    sentences: ['Turn left.', 'Go straight.'],
    quiz: [
      { question: 'What is "Trái"?', options: ['Left', 'Right', 'Straight'], correctAnswer: 'Left', type: 'multiple-choice' }
    ],
    aiIntro: "Don't get lost! Let's learn directions.",
    aiChatTopic: 'Directions'
  },
  {
    id: 's-20',
    topic: 'Time',
    level: 'Starters',
    title: 'Unit 20: Time',
    description: 'What time is it?',
    vocabulary: [
      { word: 'Clock', meaning: 'Đồng hồ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Clock' },
      { word: 'Hour', meaning: 'Giờ', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Hour' },
      { word: 'Minute', meaning: 'Phút', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Minute' },
    ],
    sentences: ['What time is it?', 'It is 8 o\'clock.'],
    quiz: [
      { question: 'What is "Đồng hồ"?', options: ['Clock', 'Watch', 'Time'], correctAnswer: 'Clock', type: 'multiple-choice' }
    ],
    aiIntro: "Tick-tock! Let's learn to tell time.",
    aiChatTopic: 'Time'
  },
  {
    id: 's-21',
    topic: 'Likes / Dislikes',
    level: 'Starters',
    title: 'Unit 21: Likes / Dislikes',
    description: 'What do you like?',
    vocabulary: [
      { word: 'Like', meaning: 'Thích', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Like' },
      { word: 'Love', meaning: 'Yêu', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Love' },
      { word: 'Hate', meaning: 'Ghét', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Hate' },
    ],
    sentences: ['I like pizza.', 'I don\'t like spiders.'],
    quiz: [
      { question: 'What is "Thích"?', options: ['Like', 'Hate', 'Want'], correctAnswer: 'Like', type: 'multiple-choice' }
    ],
    aiIntro: "I like English! What do you like?",
    aiChatTopic: 'Likes'
  },
  {
    id: 's-22',
    topic: 'Can / Can’t',
    level: 'Starters',
    title: 'Unit 22: Can / Can’t',
    description: 'What can you do?',
    vocabulary: [
      { word: 'Can', meaning: 'Có thể', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Can' },
      { word: 'Can\'t', meaning: 'Không thể', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Cant' },
    ],
    sentences: ['I can swim.', 'I can\'t fly.'],
    quiz: [
      { question: 'What is "Có thể"?', options: ['Can', 'Can\'t', 'Must'], correctAnswer: 'Can', type: 'multiple-choice' }
    ],
    aiIntro: "You are amazing! What can you do?",
    aiChatTopic: 'Abilities'
  },
  {
    id: 's-23',
    topic: 'Have / Has',
    level: 'Starters',
    title: 'Unit 23: Have / Has',
    description: 'What do you have?',
    vocabulary: [
      { word: 'Have', meaning: 'Có', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Have' },
      { word: 'Has', meaning: 'Có (số ít)', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Has' },
    ],
    sentences: ['I have a cat.', 'She has a dog.'],
    quiz: [
      { question: 'I ___ a book.', options: ['have', 'has'], correctAnswer: 'have', type: 'multiple-choice' }
    ],
    aiIntro: "Let's talk about our things!",
    aiChatTopic: 'Possession'
  },
  {
    id: 's-24',
    topic: 'There is / There are',
    level: 'Starters',
    title: 'Unit 24: There is / There are',
    description: 'What is there?',
    vocabulary: [
      { word: 'There is', meaning: 'Có (một)', image: 'https://api.dicebear.com/7.x/icons/svg?seed=One' },
      { word: 'There are', meaning: 'Có (nhiều)', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Many' },
    ],
    sentences: ['There is an apple.', 'There are two cats.'],
    quiz: [
      { question: '___ two birds.', options: ['There is', 'There are'], correctAnswer: 'There are', type: 'multiple-choice' }
    ],
    aiIntro: "Look around! What do you see?",
    aiChatTopic: 'Existence'
  },
  {
    id: 's-25',
    topic: 'Prepositions',
    level: 'Starters',
    title: 'Unit 25: Prepositions',
    description: 'In, on, under.',
    vocabulary: [
      { word: 'In', meaning: 'Trong', image: 'https://api.dicebear.com/7.x/icons/svg?seed=In' },
      { word: 'On', meaning: 'Trên', image: 'https://api.dicebear.com/7.x/icons/svg?seed=On' },
      { word: 'Under', meaning: 'Dưới', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Under' },
    ],
    sentences: ['The cat is on the table.', 'The ball is under the bed.'],
    quiz: [
      { question: 'What is "Trên"?', options: ['In', 'On', 'Under'], correctAnswer: 'On', type: 'multiple-choice' }
    ],
    aiIntro: "Where is everything? Let's find out!",
    aiChatTopic: 'Positions'
  },
  {
    id: 's-26',
    topic: 'Daily conversation',
    level: 'Starters',
    title: 'Unit 26: Daily conversation',
    description: 'Talk to friends.',
    vocabulary: [
      { word: 'How are you?', meaning: 'Bạn khỏe không?', image: 'https://api.dicebear.com/7.x/icons/svg?seed=How' },
      { word: 'Fine, thanks', meaning: 'Tôi khỏe, cảm ơn', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Fine' },
    ],
    sentences: ['How are you today?', 'Nice to meet you.'],
    quiz: [
      { question: 'How do you say "Bạn khỏe không?"', options: ['How are you?', 'What is your name?'], correctAnswer: 'How are you?', type: 'multiple-choice' }
    ],
    aiIntro: "Let's practice talking like friends!",
    aiChatTopic: 'Conversation'
  },
  {
    id: 's-27',
    topic: 'Shopping',
    level: 'Starters',
    title: 'Unit 27: Shopping',
    description: 'Buy things.',
    vocabulary: [
      { word: 'Buy', meaning: 'Mua', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Buy' },
      { word: 'Price', meaning: 'Giá cả', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Price' },
      { word: 'Money', meaning: 'Tiền', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Money' },
    ],
    sentences: ['How much is it?', 'I want to buy this.'],
    quiz: [
      { question: 'What is "Tiền"?', options: ['Money', 'Price', 'Buy'], correctAnswer: 'Money', type: 'multiple-choice' }
    ],
    aiIntro: "Let's go shopping! What do you want to buy?",
    aiChatTopic: 'Shopping'
  },
  {
    id: 's-28',
    topic: 'At the park',
    level: 'Starters',
    title: 'Unit 28: At the park',
    description: 'Have fun outside.',
    vocabulary: [
      { word: 'Slide', meaning: 'Cầu trượt', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Slide' },
      { word: 'Swing', meaning: 'Xích đu', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Swing' },
      { word: 'Tree', meaning: 'Cái cây', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Tree' },
    ],
    sentences: ['I play on the slide.', 'The trees are green.'],
    quiz: [
      { question: 'What is "Xích đu"?', options: ['Slide', 'Swing', 'Tree'], correctAnswer: 'Swing', type: 'multiple-choice' }
    ],
    aiIntro: "It's a beautiful day at the park!",
    aiChatTopic: 'Park'
  },
  {
    id: 's-29',
    topic: 'At school',
    level: 'Starters',
    title: 'Unit 29: At school',
    description: 'Learn and play.',
    vocabulary: [
      { word: 'Teacher', meaning: 'Giáo viên', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Teacher' },
      { word: 'Student', meaning: 'Học sinh', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Student' },
      { word: 'Classroom', meaning: 'Lớp học', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Classroom' },
    ],
    sentences: ['Listen to the teacher.', 'I love my school.'],
    quiz: [
      { question: 'What is "Giáo viên"?', options: ['Teacher', 'Student', 'Classroom'], correctAnswer: 'Teacher', type: 'multiple-choice' }
    ],
    aiIntro: "School is cool! Let's learn together.",
    aiChatTopic: 'School'
  },
  {
    id: 's-30',
    topic: 'Review + Mock test',
    level: 'Starters',
    title: 'Unit 30: Review + Mock test',
    description: 'Final challenge!',
    vocabulary: [
      { word: 'Review', meaning: 'Ôn tập', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Review' },
      { word: 'Test', meaning: 'Bài kiểm tra', image: 'https://api.dicebear.com/7.x/icons/svg?seed=Test' },
    ],
    sentences: ['I am ready for the test.', 'I can speak English!'],
    quiz: [
      { question: 'Are you ready?', options: ['Yes', 'No'], correctAnswer: 'Yes', type: 'multiple-choice' }
    ],
    aiIntro: "You've done it! Let's review everything you've learned.",
    aiChatTopic: 'Review'
  },
];
