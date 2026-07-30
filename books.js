/*
const books = [
  
  {
    id: 1,
    title: "मन की लालच",
    category: "PSYCHOLOGY",
    subtitle: "मन की उन इच्छाओं को समझें, जो कभी भरती नहीं।",
    price: "₹199",
    rating: "4.9",
    readers: "450+ Readers",
    cover: "/image /book1.jpg",
    link: "/cloud.html"
  },
  
  {
    id: 2,
    title: "प्रेम यात्रा",
    category: "RELATIONSHIPS",
    subtitle: "जब प्रेम सुकून नहीं, भीतर का दर्द बन जाए।",
    price: "₹199",
    rating: "4.8",
    readers: "380+ Readers",
    cover: "/image /book2.jpg",
    link: "book.html?id=2"
  },
  
  {
    id: 3,
    title: "खुद का निर्माण",
    category: "SELF GROWTH",
    subtitle: "खुद को समझें, फिर खुद को नए सिरे से गढ़ें और बेहतर बनें।",
    price: "₹99",
    rating: "4.5",
    readers: "790+ Readers",
    cover: "/image /book3.jpg",
    link: "book.html?id=3"
  }
  
];
*/




const books = [
    {
      id: 1,
      title: 'मन का लालच',
      category: 'PSYCHOLOGY',
      subtitle: "मन की उन इच्छाओं को समझें, जो कभी भरती नहीं।",
      price : 199,
      rating: "4.8", 
      readers: "450+ Readers",
     
      author: 'पी सागर कुमार',
      ratingCount: 312, 
      pages: 201, 
      format: 'ebook',
      priceOld: 299, 
      priceNow: 199,
      
      language: 'Hindi', 
      fileSize: '6.5MB',
      description: `क्या आपने कभी गौर किया है कि एक इच्छा पूरी होते ही मन दूसरी इच्छा पैदा कर देता है ? थोड़ा और पैसा, थोड़ा और प्यार, थोड़ी और सफलता— और हम सोचते रहते हैं, “बस यह मिल जाए, फिर सब ठीक होगा।”

लेकिन लालच हमेशा लालच बनकर नहीं आता। कभी वह ज़रूरत लगता है, कभी महत्त्वाकांक्षा, कभी तुलना और कभी खो देने का डर।

“ मन का लालच” मन के इसी अदृश्य खेल को खोलती है। मनोविज्ञान और जीवन से जुड़ी कहानियों के माध्यम से यह किताब दिखाती है कि हमारी इच्छाएँ कब हमारे फैसलों, रिश्तों और शांति पर हावी होने लगती हैं।

इसे पढ़ते हुए शायद आप दूसरों को नहीं, खुद को पहचानने लगें।

क्योंकि असली सवाल यह नहीं कि आपके अंदर लालच है या नहीं। सवाल यह है— आपके कितने फैसले सच में आपके हैं, और कितने उस आवाज़ के जो आज भी कह रही है—“ थोड़ा और।”`,
      cover: '/image /man-cover.jpg',
      gallery:[
        'man-page1.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'man-page2.jpg',
        '/image /man-page1.jpg'
      ],
      preview: [
        'man-page1.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'man-page2.jpg',
        'man-page4.jpg',
        'man-page3.jpg',
        'man-page1.jpg',
        'man-page2.jpg',
        'man-page4.jpg'
      ],
      ratingDist: [72,20,5,2,1],
      bestSeller: true,
      //link: "book.html?id=1",
      link: "/cloud.html?id=1"
    },
    {
  id: 2,
  title: 'The Quiet Ambition',
  author: 'Ananya Rao',
  category: 'Non-Fiction',
  rating: 4.8,
  ratingCount: 312,
  pages: 168,
  format: 'PDF',
  priceOld: 299,
  priceNow: 199,
  language: 'English',
  fileSize: '4.2 MB',
  description: 'Ae. Written for people who are tired of performing their goals out loud.',
  cover: '/image /prem-cover.jpg',
  gallery: [
    'prem-page1.jpg',
    'prem-page4.jpg',
    'prem-page3.jpg',
    'prem-page2.jpg',
    'prem-page1.jpg'
  ],
  preview: [
    'prem-page1.jpg',
    'prem-page4.jpg',
    'prem-page3.jpg',
    'prem-page2.jpg',
    'prem-page4.jpg',
    'prem-page3.jpg',
    'prem-page1.jpg'
  ],
  ratingDist: [72, 20, 5, 2, 1],
  bestSeller: true,
  link: "/cloud.html?id=2"
},
{
  id: 3,
  title: 'The Quiet Ambition',
  author: 'Ananya Rao',
  category: 'Non-Fiction',
  rating: 4.8,
  ratingCount: 312,
  pages: 168,
  format: 'PDF',
  priceOld: 299,
  priceNow: 199,
  language: 'English',
  fileSize: '4.2 MB',
  description: 'Ae. Written for people who are tired of performing their goals out loud.',
  cover: '/image /book1-cover.jpg',
  gallery: [
    '/image /book-page1.jpg',
    '/image /book-page4.jpg',
    '/image /book-page3.jpg',
    '/image /book-page2.jpg',
    '/image /book-page1.jpg'
  ],
  preview: [
    '/image /book-page1.jpg',
    '/image /book-page4.jpg',
    '/image /book-page3.jpg',
    '/image /book-page2.jpg',
    '/image /book-page4.jpg',
    '/image /book-page3.jpg',
    '/image /book-page1.jpg'
  ],
  ratingDist: [72, 20, 5, 2, 1],
  bestSeller: true,
  link: "/cloud.html?id=3"
}]

const BOOKS = books;