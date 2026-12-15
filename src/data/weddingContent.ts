export type Language = 'en' | 'hi';

export interface EventCopy {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  mapsQuery: string;
  mapsUrl?: string;
  isoStart: string;
  isoEnd: string;
  calendarDay: number;
  calendarMonth: 'feb' | 'mar';
}

export interface PhotoItem {
  src: string;
  captionEn: string;
  captionHi: string;
  cropBottom?: boolean;
  objectPosition?: string;
}

export interface WeddingCopy {
  groomName: string;
  brideName: string;
  andUpper: string;
  intro: {
    areGettingMarried: string;
    scrollHint: string;
  };
  invitation: {
    sacredInvocation: string;
    blessingLead: string;
    inviteHeading: string;
    groomParentage: string;
    andWord: string;
    brideParentage: string;
    closingLead: string;
  };
  events: EventCopy[];
  ourStory: {
    kickerTop: string;
    kickerSub: string;
    heading: string;
    verseLines: string[];
  };
  familyGallery: {
    heading: string;
    subheading: string;
    photos: PhotoItem[];
  };
  calendar: {
    heading: string;
    subheading: string;
    febLabel: string;
    marLabel: string;
    weekdays: string[];
    addToCalendar: string;
    tapDateHint: string;
  };
  blessings: {
    monogram: string;
    heading: string;
    verse: string;
    groomSideLabel: string;
    groomParents: string;
    brideSideLabel: string;
    brideParents: string;
    showerButton: string;
    blessedConfirm: string;
  };
  hashtag: {
    tag: string;
    caption: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    celebrationStarted: string;
  };
  details: {
    heading: string;
    ceremonyVenueLabel: string;
    ceremonyVenueValue: string;
    weddingVenueLabel: string;
    weddingVenueValue: string;
    mapsButton: string;
    footerBlessing: string;
  };
  controls: {
    musicPlayLabel: string;
    musicPauseLabel: string;
  };
}

export const ARTWORK_PATHS = {
  introRamMandir: '/images/opt/intro_ram_mandir.webp',
  invitationBg: '/images/opt/invitation_bg.webp',
  tilakArt: '/images/opt/tilak_art.webp',
  laganMatkorArt: '/images/opt/lagan_matkor_art.webp',
  haldiCouple: '/images/opt/haldi_couple.webp',
  mehendiSangeetCouple: '/images/opt/mehendi_sangeet_couple.webp',
  baraatGroom: '/images/opt/baraat_groom.webp',
  weddingMandap: '/images/opt/wedding_mandap.webp',
  receptionCouple: '/images/opt/reception_couple.webp',
  peacockArchBg: '/images/opt/peacock_arch_bg.webp',
} as const;

// Bride & Groom portraits provided by user for Our Story frame
export const COUPLE_STORY_PHOTOS: PhotoItem[] = [
  {
    src: '/images/opt/story_1.webp',
    captionEn: 'Vivek & Manshi · Together Forever',
    captionHi: 'विवेक और मानसी · जीवन संगिनी',
    cropBottom: true,
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/story_2.webp',
    captionEn: 'Manshi Sinha',
    captionHi: 'मानसी सिन्हा',
    objectPosition: 'object-center',
  },
  {
    src: '/images/opt/story_3.webp',
    captionEn: 'Vivek Kumar',
    captionHi: 'विवेक कुमार',
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/story_4.webp',
    captionEn: 'Manshi',
    captionHi: 'मानसी',
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/story_5.webp',
    captionEn: 'Vivek',
    captionHi: 'विवेक',
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/story_6.webp',
    captionEn: 'Ring Ceremony Moments',
    captionHi: 'सगाई के मधुर पल',
    objectPosition: 'object-top',
  },
];

// Group & family photos provided by user for Family Gallery section
export const FAMILY_PHOTOS: PhotoItem[] = [
  {
    src: '/images/opt/family_1.webp',
    captionEn: 'Joyous Smiles with Family & Friends',
    captionHi: 'परिवार और प्रियजनों के साथ खुशियाँ',
    objectPosition: 'object-center',
  },
  {
    src: '/images/opt/family_2.webp',
    captionEn: 'Warm Blessings from Elders',
    captionHi: 'बड़ों का स्नेह एवं आशीर्वाद',
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/family_3.webp',
    captionEn: 'Celebrating Together as One Family',
    captionHi: 'दोनों परिवारों का आत्मीय संगम',
    objectPosition: 'object-top',
  },
  {
    src: '/images/opt/family_4.webp',
    captionEn: 'Cherished Ring Ceremony Gathering',
    captionHi: 'सगाई समारोह की सुनहरी स्मृतियाँ',
    objectPosition: 'object-top',
  },
];

const PHUSRO_ADDRESS = 'Phusro, Jharkhand 829144';
const GIRIDIH_ADDRESS =
  'Road, Giridih JP Nagar, Karabala Rd, Jai Prakash Nagar, Giridih, Jharkhand 815302';
export const WEDDING_MAP_URL =
  'https://maps.app.goo.gl/auQqbqLYmv5NZufT9?g_st=aw';

export const WEDDING_CONTENT: Record<Language, WeddingCopy> = {
  en: {
    groomName: 'VIVEK KUMAR',
    brideName: 'MANSHI SINHA',
    andUpper: 'AND',
    intro: {
      areGettingMarried: 'ARE GETTING MARRIED',
      scrollHint: 'Scroll to view invitation',
    },
    invitation: {
      sacredInvocation: '॥ श्री गणेशाय नमः ॥',
      blessingLead:
        'With the blessings of God and our beloved families, we cordially invite you to celebrate',
      inviteHeading: 'Invite',
      groomParentage: '(S/o Mr. Arun Kumar Ambastha & Mrs. Susila Sinha)',
      andWord: 'and',
      brideParentage: '(D/o Mr. Ramesh Kumar Sinha & Mrs. Bharti Jaipuriyar)',
      closingLead: 'On the following events',
    },
    events: [
      {
        id: 'tilak',
        title: 'Tilak',
        date: '24 February 2027',
        time: '7:00 PM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270224T190000',
        isoEnd: '20270224T220000',
        calendarDay: 24,
        calendarMonth: 'feb',
      },
      {
        id: 'lagan-matkor',
        title: 'Lagan / Matkor',
        date: '25 February 2027',
        time: '10:00 AM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270225T100000',
        isoEnd: '20270225T130000',
        calendarDay: 25,
        calendarMonth: 'feb',
      },
      {
        id: 'haldi',
        title: 'Haldi',
        date: '26 February 2027',
        time: '7:00 PM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270226T190000',
        isoEnd: '20270226T220000',
        calendarDay: 26,
        calendarMonth: 'feb',
      },
      {
        id: 'mehendi-sangeet',
        title: 'Mehendi & Sangeet',
        date: '27 February 2027',
        time: '7:00 PM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270227T190000',
        isoEnd: '20270227T230000',
        calendarDay: 27,
        calendarMonth: 'feb',
      },
      {
        id: 'baraat',
        title: 'Baraat',
        date: '28 February 2027',
        time: '5:00 PM – 6:30 PM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270228T170000',
        isoEnd: '20270228T183000',
        calendarDay: 28,
        calendarMonth: 'feb',
      },
      {
        id: 'wedding',
        title: 'Wedding',
        date: '28 February 2027',
        time: '7:00 PM onwards',
        venue: GIRIDIH_ADDRESS,
        mapsQuery:
          'Karabala Rd, Jai Prakash Nagar, Giridih, Jharkhand 815302',
        mapsUrl: WEDDING_MAP_URL,
        isoStart: '20270228T190000',
        isoEnd: '20270301T010000',
        calendarDay: 28,
        calendarMonth: 'feb',
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '2 March 2027',
        time: '7:00 PM',
        venue: PHUSRO_ADDRESS,
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270302T190000',
        isoEnd: '20270302T230000',
        calendarDay: 2,
        calendarMonth: 'mar',
      },
    ],
    ourStory: {
      kickerTop: 'Meet The',
      kickerSub: 'Bride & Groom',
      heading: 'Our Story',
      verseLines: [
        'A chance hello became our favourite song.',
        'Through sunset rides, we found where we belong.',
        'From shared little joys to dreams that grew,',
        'Now every tomorrow begins with us two.',
      ],
    },
    familyGallery: {
      heading: 'With Our Beloved Family',
      subheading: 'Precious group moments from our engagement & celebrations',
      photos: FAMILY_PHOTOS,
    },
    calendar: {
      heading: 'Wedding Calendar',
      subheading: 'February – March 2027 · Save the auspicious dates',
      febLabel: 'February 2027',
      marLabel: 'March 2027',
      weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      addToCalendar: 'Save Date (.ics)',
      tapDateHint: 'Select any highlighted date to inspect event timing & venue',
    },
    blessings: {
      monogram: 'V ♥ M · 28 FEB 2027',
      heading: 'Awaiting Your Blessings',
      verse:
        'With folded hands and joyful hearts, our families await your gracious presence and heartfelt blessings as Vivek & Manshi begin their sacred journey together.',
      groomSideLabel: 'Groom’s Family · Phusro',
      groomParents: 'Mr. Arun Kumar Ambastha & Mrs. Susila Sinha',
      brideSideLabel: 'Bride’s Family · Giridih',
      brideParents: 'Mr. Ramesh Kumar Sinha & Mrs. Bharti Jaipuriyar',
      showerButton: 'Shower Floral Blessings',
      blessedConfirm: 'Blessings Showered · Thank You',
    },
    hashtag: {
      tag: '#VivekAndManshi',
      caption: 'Share your blessings and memories with our wedding hashtag',
    },
    countdown: {
      heading: 'Counting the Days',
      subheading: 'Until the Wedding · 28 February 2027',
      days: 'D',
      hours: 'H',
      minutes: 'M',
      seconds: 'S',
      celebrationStarted: 'The Wedding Celebrations Have Begun',
    },
    details: {
      heading: 'Wedding Venues',
      ceremonyVenueLabel: 'Tilak, Lagan / Matkor, Haldi, Mehendi & Sangeet, Baraat & Reception',
      ceremonyVenueValue: PHUSRO_ADDRESS,
      weddingVenueLabel: 'Shubh Vivah (Wedding Ceremony)',
      weddingVenueValue: GIRIDIH_ADDRESS,
      mapsButton: 'Open in Google Maps',
      footerBlessing: 'With Love & Warm Regards · Ambastha & Sinha Families',
    },
    controls: {
      musicPlayLabel: 'Play wedding song',
      musicPauseLabel: 'Pause wedding song',
    },
  },
  hi: {
    groomName: 'विवेक कुमार',
    brideName: 'मानसी सिन्हा',
    andUpper: 'संग',
    intro: {
      areGettingMarried: 'परिणय सूत्र में बंधने जा रहे हैं',
      scrollHint: 'निमंत्रण देखने के लिए स्क्रॉल करें',
    },
    invitation: {
      sacredInvocation: '॥ श्री गणेशाय नमः ॥',
      blessingLead:
        'ईश्वर की असीम कृपा एवं हमारे प्रिय परिजनों के आशीर्वाद से, हम आपको सपरिवार आमंत्रित करते हैं',
      inviteHeading: 'शुभ निमंत्रण',
      groomParentage: '(सुपुत्र श्री अरुण कुमार अम्बष्ठ एवं श्रीमती सुशीला सिन्हा)',
      andWord: 'संग',
      brideParentage: '(सुपुत्री श्री रमेश कुमार सिन्हा एवं श्रीमती भारती जयपुरियार)',
      closingLead: 'निम्नलिखित मांगलिक कार्यक्रमों में पधारें',
    },
    events: [
      {
        id: 'tilak',
        title: 'तिलक समारोह',
        date: '24 फरवरी 2027',
        time: 'शाम 7:00 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270224T190000',
        isoEnd: '20270224T220000',
        calendarDay: 24,
        calendarMonth: 'feb',
      },
      {
        id: 'lagan-matkor',
        title: 'लगन / मटकोर',
        date: '25 फरवरी 2027',
        time: 'प्रातः 10:00 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270225T100000',
        isoEnd: '20270225T130000',
        calendarDay: 25,
        calendarMonth: 'feb',
      },
      {
        id: 'haldi',
        title: 'हल्दी रस्म',
        date: '26 फरवरी 2027',
        time: 'शाम 7:00 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270226T190000',
        isoEnd: '20270226T220000',
        calendarDay: 26,
        calendarMonth: 'feb',
      },
      {
        id: 'mehendi-sangeet',
        title: 'मेहंदी एवं संगीत',
        date: '27 फरवरी 2027',
        time: 'शाम 7:00 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270227T190000',
        isoEnd: '20270227T230000',
        calendarDay: 27,
        calendarMonth: 'feb',
      },
      {
        id: 'baraat',
        title: 'बारात प्रस्थान',
        date: '28 फरवरी 2027',
        time: 'शाम 5:00 – 6:30 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270228T170000',
        isoEnd: '20270228T183000',
        calendarDay: 28,
        calendarMonth: 'feb',
      },
      {
        id: 'wedding',
        title: 'शुभ विवाह',
        date: '28 फरवरी 2027',
        time: 'रात्रि 7:00 बजे से',
        venue: 'रोड, गिरिडीह जेपी नगर, करबला रोड, जय प्रकाश नगर, गिरिडीह, झारखंड 815302',
        mapsQuery:
          'Karabala Rd, Jai Prakash Nagar, Giridih, Jharkhand 815302',
        mapsUrl: WEDDING_MAP_URL,
        isoStart: '20270228T190000',
        isoEnd: '20270301T010000',
        calendarDay: 28,
        calendarMonth: 'feb',
      },
      {
        id: 'reception',
        title: 'प्रीतिभोज (रिसेप्शन)',
        date: '2 मार्च 2027',
        time: 'शाम 7:00 बजे',
        venue: 'फुसरो, झारखंड 829144',
        mapsQuery: 'Phusro, Jharkhand 829144',
        isoStart: '20270302T190000',
        isoEnd: '20270302T230000',
        calendarDay: 2,
        calendarMonth: 'mar',
      },
    ],
    ourStory: {
      kickerTop: 'परिचय',
      kickerSub: 'वर एवं वधू',
      heading: 'हमारी कहानी',
      verseLines: [
        'एक मधुर मुलाकात से शुरू हुआ स्नेह का सुंदर गीत,',
        'सपनों और विश्वास की राह पर बन गए हम जीवन-मीत।',
        'परिवार के आशीर्वाद और खुशियों से सजा यह बंधन,',
        'अब साथ चलेंगे हर आने वाले कल के संग हम दोनों।',
      ],
    },
    familyGallery: {
      heading: 'प्रिय परिवारजन के संग',
      subheading: 'सगाई समारोह एवं परिवारजनों की स्नेहिल समूह झलकियाँ',
      photos: FAMILY_PHOTOS,
    },
    calendar: {
      heading: 'विवाह पंचांग कैलेंडर',
      subheading: 'फरवरी – मार्च 2027 · मांगलिक तिथियाँ सहेजें',
      febLabel: 'फरवरी 2027',
      marLabel: 'मार्च 2027',
      weekdays: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
      addToCalendar: 'कैलेंडर में जोड़ें (.ics)',
      tapDateHint: 'किसी भी तिथि पर टैप करके कार्यक्रम का समय और स्थान देखें',
    },
    blessings: {
      monogram: 'विवेक ♥ मानसी · 28 फरवरी 2027',
      heading: 'दर्शनाभिलाषी एवं आशीर्वाद',
      verse:
        'असीम स्नेह और आनंद के साथ हमारे परिवारजन आपकी गरिमामयी उपस्थिति एवं हृदय से दिए गए आशीर्वाद की प्रतीक्षा में हैं।',
      groomSideLabel: 'वर पक्ष · फुसरो',
      groomParents: 'श्री अरुण कुमार अम्बष्ठ एवं श्रीमती सुशीला सिन्हा',
      brideSideLabel: 'वधू पक्ष · गिरिडीह',
      brideParents: 'श्री रमेश कुमार सिन्हा एवं श्रीमती भारती जयपुरियार',
      showerButton: 'पुष्प वर्षा एवं आशीर्वाद दें',
      blessedConfirm: 'स्नेहिल आशीर्वाद के लिए धन्यवाद',
    },
    hashtag: {
      tag: '#VivekAndManshi',
      caption: 'हमारी खुशियों की झलकियाँ और आशीर्वाद साझा करें',
    },
    countdown: {
      heading: 'शुभ घड़ी की प्रतीक्षा',
      subheading: 'शुभ विवाह · 28 फरवरी 2027',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      celebrationStarted: 'विवाह उत्सव का शुभारंभ हो चुका है',
    },
    details: {
      heading: 'विवाह स्थल विवरण',
      ceremonyVenueLabel: 'तिलक, लगन / मटकोर, हल्दी, मेहंदी व संगीत, बारात एवं रिसेप्शन',
      ceremonyVenueValue: 'फुसरो, झारखंड 829144',
      weddingVenueLabel: 'शुभ विवाह स्थल',
      weddingVenueValue: 'रोड, गिरिडीह जेपी नगर, करबला रोड, जय प्रकाश नगर, गिरिडीह, झारखंड 815302',
      mapsButton: 'Google Maps पर देखें',
      footerBlessing: 'स्नेहाकांक्षी · अम्बष्ठ एवं सिन्हा परिवार',
    },
    controls: {
      musicPlayLabel: 'संगीत चलाएं',
      musicPauseLabel: 'संगीत रोकें',
    },
  },
};
