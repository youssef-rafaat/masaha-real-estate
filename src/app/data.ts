export type Purpose = 'بيع' | 'إيجار';

export interface Property {
  id: string;
  title: string;
  area: string;
  city: string;
  type: string;
  purpose: Purpose;
  price: number;
  beds: number;
  baths: number;
  size: number;
  img: string;
  gallery: string[];
  desc: string;
  features: string[];
  delivery: string;
  agent: { name: string; role: string; phone: string; whatsapp: string };
  isNew?: boolean;
  own?: boolean;
  addedAt: number;
}

const AGENT = { name: 'كريم الشاذلي', role: 'مستشار عقاري', phone: '201234567890', whatsapp: '201234567890' };

export const TYPES = ['شقة', 'فيلا', 'دوبلكس', 'شاليه', 'مكتب', 'استوديو'];
export const AREAS = ['القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'الزمالك', 'مدينة نصر', 'العاصمة الإدارية', 'العين السخنة', 'أكتوبر'];

export const PROPERTIES: Property[] = [
  {
    id: 'AR-1041', title: 'شقة ٣ غرف بفيو حدائق', area: 'القاهرة الجديدة', city: 'التجمع الخامس', type: 'شقة', purpose: 'بيع',
    price: 4850000, beds: 3, baths: 2, size: 165, img: 'img/p1.png', gallery: ['img/p1.png', 'img/p3.png', 'img/p5.png', 'img/p10.png'],
    desc: 'شقة بحري في كومباوند هادي على بُعد دقيقتين من التسعين الشمالي. تشطيب سوبر لوكس، مطبخ أمريكي، وريسبشن ٤٥ متر بفيو مباشر على الحدائق الداخلية. الصيانة مدفوعة لسنتين.',
    features: ['تشطيب سوبر لوكس', 'فيو حدائق', 'أسانسير خاص', 'جراج مغطى', 'أمن ٢٤ ساعة', 'تكييفات مركبة'],
    delivery: 'جاهز للاستلام', agent: AGENT, isNew: true, addedAt: 12
  },
  {
    id: 'AR-1042', title: 'فيلا مستقلة بحمام سباحة', area: 'الشيخ زايد', city: 'الحي الأول', type: 'فيلا', purpose: 'بيع',
    price: 21500000, beds: 5, baths: 4, size: 420, img: 'img/p2.png', gallery: ['img/p2.png', 'img/p7.png', 'img/p3.png', 'img/p5.png'],
    desc: 'فيلا على مساحة ٦٠٠ متر مبني ٤٢٠ متر، دورين ورووف. حمام سباحة، جاردن ١٨٠ متر، وغرفة خدمة. الشارع هادي ومغلق بأمن، وقريبة من مول العرب بـ٧ دقائق.',
    features: ['حمام سباحة خاص', 'جاردن ١٨٠م', 'غرفة خدمة', 'رووف مستقل', 'جراج ٢ سيارة', 'شارع مغلق'],
    delivery: 'جاهز للاستلام', agent: AGENT, addedAt: 30
  },
  {
    id: 'AR-1043', title: 'شقة مفروشة للإيجار السنوي', area: 'المعادي', city: 'دجلة', type: 'شقة', purpose: 'إيجار',
    price: 28000, beds: 2, baths: 2, size: 120, img: 'img/p5.png', gallery: ['img/p5.png', 'img/p3.png', 'img/p1.png', 'img/p10.png'],
    desc: 'شقة مفروشة بالكامل في دجلة، دور رابع بأسانسير. متشطبة بذوق حديث، مطبخ مجهز بالكامل وغسالة وأجهزة. الإيجار سنوي والدفع كل ٣ شهور.',
    features: ['مفروشة بالكامل', 'مطبخ مجهز', 'أسانسير', 'قريبة من المترو', 'عداد كهرباء خاص'],
    delivery: 'متاحة فوراً', agent: AGENT, addedAt: 8
  },
  {
    id: 'AR-1044', title: 'مكتب إداري ١٤٠م في برج', area: 'القاهرة الجديدة', city: 'الحي المالي', type: 'مكتب', purpose: 'إيجار',
    price: 65000, beds: 0, baths: 2, size: 140, img: 'img/p4.png', gallery: ['img/p4.png', 'img/p11.png', 'img/p6.png'],
    desc: 'مكتب إداري في برج على المحور المركزي، تقسيم مفتوح + غرفة اجتماعات + ٢ حمام. البرج فيه أمن واستقبال ومولدات وتكييف مركزي. الإيجار بدون تشطيب أو بتشطيب حسب الطلب.',
    features: ['تكييف مركزي', 'استقبال وأمن', 'مولد كهرباء', '٢ أسانسير', 'جراج للزوار'],
    delivery: 'متاحة فوراً', agent: AGENT, isNew: true, addedAt: 3
  },
  {
    id: 'AR-1045', title: 'شاليه بفيو بحر مباشر', area: 'العين السخنة', city: 'الزعفرانة', type: 'شاليه', purpose: 'بيع',
    price: 3600000, beds: 2, baths: 1, size: 95, img: 'img/p8.png', gallery: ['img/p8.png', 'img/p5.png', 'img/p6.png'],
    desc: 'شاليه في قرية على البحر مباشرة، الدور الأول بفيو مفتوح على البحر. القرية فيها ٤ حمامات سباحة وشاطئ خاص ونادي أطفال. الصيانة ٨٪ سنوياً.',
    features: ['فيو بحر مباشر', 'شاطئ خاص', '٤ حمامات سباحة', 'نادي أطفال', 'أمن ٢٤ ساعة'],
    delivery: 'جاهز للاستلام', agent: AGENT, addedAt: 45
  },
  {
    id: 'AR-1046', title: 'دوبلكس بحديقة خاصة', area: 'أكتوبر', city: 'غرب سوميد', type: 'دوبلكس', purpose: 'بيع',
    price: 7200000, beds: 4, baths: 3, size: 245, img: 'img/p9.png', gallery: ['img/p9.png', 'img/p1.png', 'img/p3.png', 'img/p5.png'],
    desc: 'دوبلكس أرضي بحديقة ٩٠ متر ومدخل مستقل. التشطيب نص لوكس وممكن يتسلم على الطوب لو تحب تعمل ديكورك. المكان هادي جداً وقريب من جامعة النيل.',
    features: ['حديقة خاصة ٩٠م', 'مدخل مستقل', 'ريسبشن ٥٠م', 'غرفة غسيل', 'جراج خاص'],
    delivery: 'تسليم بعد ٤ شهور', agent: AGENT, addedAt: 20
  },
  {
    id: 'AR-1047', title: 'شقة ١٥٥م استلام فوري', area: 'العاصمة الإدارية', city: 'الحي السابع R7', type: 'شقة', purpose: 'بيع',
    price: 5400000, beds: 3, baths: 2, size: 155, img: 'img/p11.png', gallery: ['img/p11.png', 'img/p1.png', 'img/p3.png'],
    desc: 'شقة في كمبوند بالحي السابع، استلام فوري وتقسيط على ٨ سنين بدون فوايد مع المطور. قريبة من الحكومة والحي الدبلوماسي، والكمبوند فيه نادي وتراك للجري.',
    features: ['استلام فوري', 'تقسيط ٨ سنين', 'نادي وتراك', 'فيو لاند سكيب', 'أمن ٢٤ ساعة'],
    delivery: 'جاهز للاستلام', agent: AGENT, addedAt: 15
  },
  {
    id: 'AR-1048', title: 'استوديو مفروش للطلبة', area: 'مدينة نصر', city: 'الحي العاشر', type: 'استوديو', purpose: 'إيجار',
    price: 9500, beds: 1, baths: 1, size: 55, img: 'img/p12.png', gallery: ['img/p12.png', 'img/p5.png'],
    desc: 'استوديو مفروش بسرير ومكتب ومطبخ صغير وحمام خاص، مناسب لطالب أو شخص لوحده. الإنترنت والكهرباء على المالك. قريب من الجامعة الألمانية ومحطة المترو.',
    features: ['مفروش', 'إنترنت شامل', 'حمام خاص', 'قريب من المترو', 'عداد مياه وكهرباء على المالك'],
    delivery: 'متاحة فوراً', agent: AGENT, addedAt: 5
  },
  {
    id: 'AR-1049', title: 'شقة ٢٠٠م على النيل', area: 'الزمالك', city: 'شارع أبو الفدا', type: 'شقة', purpose: 'إيجار',
    price: 95000, beds: 3, baths: 3, size: 200, img: 'img/p3.png', gallery: ['img/p3.png', 'img/p5.png', 'img/p10.png', 'img/p1.png'],
    desc: 'شقة كلاسيك بحالة ممتازة بفيو جزئي على النيل. ٣ غرف وصالة كبيرة وسفرة منفصلة وغرفة خدمة. البناية قديمة وهادية وبها أسانسير وporter.',
    features: ['فيو نيل', 'صالة ٦٠م', 'غرفة خدمة', 'بواب بالمبنى', 'دور ثالث بأسانسير'],
    delivery: 'متاحة فوراً', agent: AGENT, addedAt: 25
  },
  {
    id: 'AR-1050', title: 'تاون هاوس ٣ أدوار', area: 'القاهرة الجديدة', city: 'المستثمرين الجنوبية', type: 'فيلا', purpose: 'بيع',
    price: 13900000, beds: 4, baths: 4, size: 310, img: 'img/p7.png', gallery: ['img/p7.png', 'img/p2.png', 'img/p9.png', 'img/p3.png'],
    desc: 'تاون هاوس في كمبوند به بحيرات صناعية. ٣ أدوار + رووف، جاردن أمامي، والتشطيب سوبر لوكس جاهز. المطور بيوفر تقسيط على ٦ سنين.',
    features: ['جاردن أمامي', 'رووف مستقل', 'كمبوند ببحيرات', 'تقسيط ٦ سنين', 'نادي اجتماعي'],
    delivery: 'جاهز للاستلام', agent: AGENT, isNew: true, addedAt: 2
  },
  {
    id: 'AR-1051', title: 'مكتب ٩٥م تشطيب كامل', area: 'المعادي', city: 'شارع ٩', type: 'مكتب', purpose: 'إيجار',
    price: 32000, beds: 0, baths: 1, size: 95, img: 'img/p6.png', gallery: ['img/p6.png', 'img/p4.png'],
    desc: 'مكتب متشطب بغرفتين وحمام ومطبخ صغير، في بناية إدارية بشارع ٩. مناسب لشركة صغيرة أو ستوديو. الكهرباء والمياه على المالك.',
    features: ['تشطيب كامل', 'غرفتين وحمام', 'إنترنت فايبر', 'أسانسير', 'قريب من المترو'],
    delivery: 'متاحة فوراً', agent: AGENT, addedAt: 18
  },
  {
    id: 'AR-1052', title: 'شقة بحرية بجاردن صغير', area: 'الشيخ زايد', city: 'الحي الثاني', type: 'شقة', purpose: 'بيع',
    price: 6400000, beds: 3, baths: 2, size: 180, img: 'img/p10.png', gallery: ['img/p10.png', 'img/p3.png', 'img/p5.png'],
    desc: 'شقة أرضي بجاردن ٤٠ متر في كمبوند صغير على الدائري. تشطيب لوكس، مطبخ مجهز، وغرفة ماستر بحمام. المكان مناسب لعيلة صغيرة.',
    features: ['جاردن ٤٠م', 'غرفة ماستر', 'مطبخ مجهز', 'كمبوند مغلق', 'قريب من الدائري'],
    delivery: 'جاهز للاستلام', agent: AGENT, addedAt: 40
  }
];
