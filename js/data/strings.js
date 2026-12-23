// Every piece of text on the site, English and Tamil side by side.
// The English must match the HTML exactly (a test checks). {words} in curly brackets get filled in by the scripts.
// The Tamil still needs checking by a Tamil reader.
window.Platform = window.Platform || {};

Platform.strings = {
  // Every page
  'nav.skip': { en: 'Skip to the main part', ta: 'முக்கியப் பகுதிக்குச் செல்லவும்' },
  'nav.label': { en: 'Main', ta: 'முதன்மை' },
  'nav.start': { en: 'Start', ta: 'தொடக்கம்' },
  'nav.timetables': { en: 'Timetables', ta: 'அட்டவணை' },
  'nav.help': { en: 'Help', ta: 'உதவி' },
  'settings.language': { en: 'Language', ta: 'மொழி' },
  'settings.largeText': { en: 'Larger text', ta: 'பெரிய எழுத்து' },
  'settings.highContrast': { en: 'High contrast', ta: 'தெளிவான நிறம்' },
  'footer.source': {
    en: "Times are from stored timetables, checked on 23 December 2026. This site can't see where your train is.",
    ta: 'நேரங்கள் சேமித்து வைத்த கால அட்டவணையிலிருந்து எடுக்கப்பட்டவை. 23 டிசம்பர் 2026 அன்று சரிபார்க்கப்பட்டது. உங்கள் ரயில் எங்கே இருக்கிறது என்று இந்தத் தளத்தால் பார்க்க முடியாது.',
  },
  'footer.board': {
    en: 'Always check the display board at the station.',
    ta: 'நிலையத்தில் உள்ள அறிவிப்புப் பலகையை எப்போதும் பாருங்கள்.',
  },

  // Trains
  'train.12676': { en: 'Kovai Express', ta: 'கோவை எக்ஸ்பிரஸ்' },
  'train.12674': { en: 'Cheran Express', ta: 'சேரன் எக்ஸ்பிரஸ்' },
  'train.12673': { en: 'Cheran Express', ta: 'சேரன் எக்ஸ்பிரஸ்' },
  'train.12676.route': {
    en: 'Coimbatore Jn to MGR Chennai Central, leaves at 15:15',
    ta: 'கோயம்புத்தூர் சந்திப்பு முதல் எம்.ஜி.ஆர் சென்னை சென்ட்ரல் வரை, புறப்படும் நேரம் 15:15',
  },
  'train.12674.route': {
    en: 'Coimbatore Jn to MGR Chennai Central, leaves at 22:50',
    ta: 'கோயம்புத்தூர் சந்திப்பு முதல் எம்.ஜி.ஆர் சென்னை சென்ட்ரல் வரை, புறப்படும் நேரம் 22:50',
  },
  'train.12673.route': {
    en: 'MGR Chennai Central to Coimbatore Jn, leaves at 22:00',
    ta: 'எம்.ஜி.ஆர் சென்னை சென்ட்ரல் முதல் கோயம்புத்தூர் சந்திப்பு வரை, புறப்படும் நேரம் 22:00',
  },
  'train.12676.short': { en: 'Kovai Express to Chennai', ta: 'கோவை எக்ஸ்பிரஸ், சென்னைக்கு' },
  'train.12674.short': { en: 'Cheran Express to Chennai', ta: 'சேரன் எக்ஸ்பிரஸ், சென்னைக்கு' },
  'train.12673.short': { en: 'Cheran Express to Coimbatore', ta: 'சேரன் எக்ஸ்பிரஸ், கோயம்புத்தூருக்கு' },

  // Home page
  'home.title': {
    en: 'Find your coach and your station | Platform',
    ta: 'உங்கள் பெட்டியையும் நிலையத்தையும் கண்டுபிடியுங்கள் | Platform',
  },
  'home.heading': {
    en: 'Find your coach. Know your station.',
    ta: 'உங்கள் பெட்டி எங்கே? உங்கள் நிலையம் எப்போது?',
  },
  'home.intro': {
    en: "Tell us your train and we'll show you where your coach is, and warn you before your station.",
    ta: 'உங்கள் ரயிலைச் சொல்லுங்கள். உங்கள் பெட்டி எங்கே நிற்கும் என்று காட்டுவோம். உங்கள் நிலையம் வரும் முன் தெரிவிப்போம்.',
  },
  'home.example.heading': { en: 'Just looking?', ta: 'சும்மா பார்க்க வந்தீர்களா?' },
  'home.example.text': {
    en: 'See a journey from Tiruppur to Salem on the Kovai Express.',
    ta: 'கோவை எக்ஸ்பிரஸில் திருப்பூரிலிருந்து சேலம் வரை ஒரு பயணத்தைப் பாருங்கள்.',
  },
  'home.example.button': { en: 'Try an example journey', ta: 'மாதிரிப் பயணத்தைப் பார்க்க' },

  // Journey form
  'form.errors': { en: 'Please fix these first', ta: 'முதலில் இவற்றைச் சரிசெய்யுங்கள்' },
  'form.train': { en: 'Which train?', ta: 'எந்த ரயில்?' },
  'form.train.hint': {
    en: 'Only these three trains are covered for now.',
    ta: 'இப்போதைக்கு இந்த மூன்று ரயில்கள் மட்டுமே உள்ளன.',
  },
  'form.from': { en: 'Where do you get on?', ta: 'எங்கே ஏறுகிறீர்கள்?' },
  'form.to': { en: 'Where do you get off?', ta: 'எங்கே இறங்குகிறீர்கள்?' },
  'form.coach': { en: 'Which coach?', ta: 'எந்தப் பெட்டி?' },
  'form.coach.hint': {
    en: "It's on your ticket, like C1, S4 or B2. No coach on your ticket? Choose General.",
    ta: 'C1, S4, B2 போல உங்கள் டிக்கெட்டில் இருக்கும். டிக்கெட்டில் பெட்டி எண் இல்லையா? பொதுப் பெட்டியைத் தேர்ந்தெடுங்கள்.',
  },
  'form.date': { en: 'Which day do you get on?', ta: 'எந்த நாளில் ஏறுகிறீர்கள்?' },
  'form.date.hint': {
    en: "Boarding after midnight? Choose the new day's date.",
    ta: 'நள்ளிரவுக்குப் பிறகு ஏறுகிறீர்களா? அடுத்த நாளின் தேதியைத் தேர்ந்தெடுங்கள்.',
  },
  'form.submit': { en: 'Show my journey', ta: 'என் பயணத்தைக் காட்டு' },
  'form.chooseTrain': { en: 'Choose a train first', ta: 'முதலில் ரயிலைத் தேர்க' },
  'form.chooseStation': { en: 'Choose a station', ta: 'நிலையத்தைத் தேர்க' },
  'form.chooseCoach': { en: 'Choose a coach', ta: 'பெட்டியைத் தேர்க' },
  'form.general': { en: 'General (no reserved seat)', ta: 'பொதுப் பெட்டி (முன்பதிவு இல்லை)' },
  'error.train': { en: 'Choose your train', ta: 'உங்கள் ரயிலைத் தேர்ந்தெடுங்கள்' },
  'error.from': { en: 'Choose where you get on', ta: 'எங்கே ஏறுகிறீர்கள் என்று தேர்ந்தெடுங்கள்' },
  'error.to': { en: 'Choose where you get off', ta: 'எங்கே இறங்குகிறீர்கள் என்று தேர்ந்தெடுங்கள்' },
  'error.order': {
    en: 'Choose a station that comes after the one where you get on',
    ta: 'நீங்கள் ஏறும் நிலையத்துக்குப் பிறகு வரும் நிலையத்தைத் தேர்ந்தெடுங்கள்',
  },
  'error.coach': { en: 'Choose your coach', ta: 'உங்கள் பெட்டியைத் தேர்ந்தெடுங்கள்' },
  'error.date': { en: 'Choose the day you get on', ta: 'நீங்கள் ஏறும் நாளைத் தேர்ந்தெடுங்கள்' },
  'error.past': {
    en: 'That journey is already over. Choose a later day',
    ta: 'அந்தப் பயணம் முடிந்துவிட்டது. வேறு நாளைத் தேர்ந்தெடுங்கள்',
  },

  // Journey page
  'journey.title': { en: 'Your journey | Platform', ta: 'உங்கள் பயணம் | Platform' },
  'journey.heading': { en: 'Your journey', ta: 'உங்கள் பயணம்' },
  'journey.none.heading': { en: 'No journey to show yet', ta: 'இன்னும் பயணம் எதுவும் இல்லை' },
  'journey.none.text': {
    en: 'Choose your train and coach first.',
    ta: 'முதலில் உங்கள் ரயிலையும் பெட்டியையும் தேர்ந்தெடுங்கள்.',
  },
  'journey.none.link': { en: 'Choose my train', ta: 'என் ரயிலைத் தேர்ந்தெடுக்க' },
  'coach.heading': { en: 'Where is my coach?', ta: 'என் பெட்டி எங்கே?' },
  'coach.check': {
    en: 'The order can change on the day. Check the display board on the platform.',
    ta: 'பெட்டிகளின் வரிசை அன்றைய நாளில் மாறலாம். நடைமேடையில் உள்ள அறிவிப்புப் பலகையைப் பாருங்கள்.',
  },
  'coach.caption': {
    en: 'The whole train, then the coaches around yours.',
    ta: 'முழு ரயில், அதன் கீழே உங்கள் பெட்டிக்கு அருகில் உள்ள பெட்டிகள்.',
  },
  'coach.flip': { en: 'Turn the drawing around', ta: 'படத்தைத் திருப்பு' },
  'station.heading': { en: 'Is my station next?', ta: 'அடுத்தது என் நிலையமா?' },
  'tap.label': { en: 'Which station are you at?', ta: 'எந்த நிலையத்தில் இருக்கிறீர்கள்?' },
  'tap.button': { en: 'We are at this station now', ta: 'இப்போது இந்த நிலையத்தில் இருக்கிறோம்' },
  'tap.hint': {
    en: "Tap this when the train stops. It fixes the times if you're running late.",
    ta: 'ரயில் நின்றதும் இதைத் தொடுங்கள். ரயில் தாமதமாக வந்தால் நேரங்கள் சரிசெய்யப்படும்.',
  },
  'delay.summary': { en: 'I know how late the train is', ta: 'ரயில் எவ்வளவு தாமதம் என்று எனக்குத் தெரியும்' },
  'delay.label': { en: 'Minutes late', ta: 'எத்தனை நிமிடம் தாமதம்' },
  'delay.button': { en: 'Use this', ta: 'இதைப் பயன்படுத்து' },
  'stops.heading': { en: 'All stops', ta: 'எல்லா நிறுத்தங்களும்' },
  'alerts.heading': { en: 'Warn me before my station', ta: 'என் நிலையம் வரும் முன் தெரிவி' },
  'alerts.text': {
    en: "You'll see a warning when your station is next, and again about 10 minutes before.",
    ta: 'அடுத்தது உங்கள் நிலையம் என்றால் ஒரு அறிவிப்பு வரும். சுமார் 10 நிமிடத்துக்கு முன் மீண்டும் ஒரு அறிவிப்பு வரும்.',
  },
  'alerts.sound': { en: 'Turn on sound', ta: 'ஒலியை இயக்கு' },
  'alerts.limits': {
    en: 'This is not an alarm clock. Warnings stop if your screen locks or you close this page.',
    ta: 'இது அலாரம் அல்ல. திரை பூட்டப்பட்டாலோ இந்தப் பக்கத்தை மூடினாலோ அறிவிப்புகள் வராது.',
  },
  'share.heading': { en: 'Send this journey to someone', ta: 'இந்தப் பயணத்தை ஒருவருக்கு அனுப்ப' },
  'share.text': {
    en: "They'll open this page with the train and coach already filled in.",
    ta: 'ரயிலும் பெட்டியும் ஏற்கெனவே நிரப்பப்பட்ட நிலையில் இந்தப் பக்கம் அவர்களுக்குத் திறக்கும்.',
  },
  'share.button': { en: 'Share the link', ta: 'இணைப்பைப் பகிர்' },
  'preview.heading': { en: 'Preview the journey', ta: 'பயணத்தை முன்கூட்டியே பார்க்க' },
  'preview.text': {
    en: 'Move the slider to see what this page shows later on. It uses a pretend time.',
    ta: 'பிறகு இந்தப் பக்கம் என்ன காட்டும் என்று பார்க்க இதை நகர்த்துங்கள். இது உண்மையான நேரம் அல்ல.',
  },
  'preview.label': { en: 'Pretend time', ta: 'மாதிரி நேரம்' },
  'preview.stop': { en: 'Go back to the real time', ta: 'உண்மையான நேரத்துக்குத் திரும்பு' },

  // Timetables page
  'timetables.title': { en: 'Timetables | Platform', ta: 'கால அட்டவணை | Platform' },
  'timetables.heading': { en: 'Timetables', ta: 'கால அட்டவணை' },
  'timetables.intro': {
    en: 'All times are Indian time on a 24-hour clock. Platforms can change on the day.',
    ta: 'எல்லா நேரங்களும் 24 மணி நேர முறையில் உள்ள இந்திய நேரம். நடைமேடை அன்றைய நாளில் மாறலாம்.',
  },
  'timetables.jump': { en: 'Trains on this page', ta: 'இந்தப் பக்கத்தில் உள்ள ரயில்கள்' },
  'table.12676.caption': {
    en: 'Coimbatore Jn to MGR Chennai Central, every day',
    ta: 'கோயம்புத்தூர் சந்திப்பு முதல் எம்.ஜி.ஆர் சென்னை சென்ட்ரல் வரை, தினமும்',
  },
  'table.12674.caption': {
    en: 'Coimbatore Jn to MGR Chennai Central, every day',
    ta: 'கோயம்புத்தூர் சந்திப்பு முதல் எம்.ஜி.ஆர் சென்னை சென்ட்ரல் வரை, தினமும்',
  },
  'table.12673.caption': {
    en: 'MGR Chennai Central to Coimbatore Jn, every day',
    ta: 'எம்.ஜி.ஆர் சென்னை சென்ட்ரல் முதல் கோயம்புத்தூர் சந்திப்பு வரை, தினமும்',
  },
  'table.station': { en: 'Station', ta: 'நிலையம்' },
  'table.arrives': { en: 'Arrives', ta: 'வருகை' },
  'table.leaves': { en: 'Leaves', ta: 'புறப்பாடு' },
  'table.platform': { en: 'Usual platform', ta: 'வழக்கமான நடைமேடை' },
  'table.starts': { en: 'Starts here', ta: 'தொடக்கம்' },
  'table.ends': { en: 'Ends here', ta: 'முடிவு' },
  'table.unknown': { en: 'Not known', ta: 'தெரியவில்லை' },
  'table.nextDay': { en: 'next day', ta: 'அடுத்த நாள்' },

  // Help page
  'help.title': { en: 'Help | Platform', ta: 'உதவி | Platform' },
  'help.heading': { en: 'Help', ta: 'உதவி' },
  'help.codes.heading': { en: 'What the letters on my ticket mean', ta: 'என் டிக்கெட்டில் உள்ள எழுத்துகளின் பொருள்' },
  'help.codes.text': {
    en: 'The letters are the type of coach. The number says which one, so S4 is the fourth sleeper coach.',
    ta: 'எழுத்து பெட்டியின் வகையைக் குறிக்கும். எண் எத்தனையாவது பெட்டி என்று குறிக்கும். S4 என்றால் நான்காவது ஸ்லீப்பர் பெட்டி.',
  },
  'help.codes.caption': { en: 'Coach codes', ta: 'பெட்டிக் குறியீடுகள்' },
  'help.codes.code': { en: 'Code', ta: 'குறியீடு' },
  'help.codes.type': { en: 'Type', ta: 'வகை' },
  'help.codes.about': { en: 'What it is', ta: 'விளக்கம்' },
  'code.GN': { en: 'General', ta: 'பொதுப் பெட்டி' },
  'code.GN.about': {
    en: 'No reserved seats. Anyone with a general ticket can sit here.',
    ta: 'முன்பதிவு இல்லை. பொது டிக்கெட் உள்ள யாரும் இங்கே உட்காரலாம்.',
  },
  'code.S': { en: 'Sleeper', ta: 'ஸ்லீப்பர்' },
  'code.S.about': { en: 'Berths, no AC.', ta: 'படுக்கை வசதி, ஏசி இல்லை.' },
  'code.D': { en: 'Second sitting', ta: 'இரண்டாம் வகுப்பு இருக்கை' },
  'code.D.about': { en: 'Reserved seats, no AC.', ta: 'முன்பதிவு இருக்கைகள், ஏசி இல்லை.' },
  'code.C': { en: 'AC chair car', ta: 'ஏசி சேர் கார்' },
  'code.C.about': { en: 'Reserved seats with AC.', ta: 'முன்பதிவு இருக்கைகள், ஏசி உண்டு.' },
  'code.B': { en: 'AC 3-tier', ta: 'ஏசி 3-அடுக்கு' },
  'code.B.about': { en: 'AC berths, three high.', ta: 'ஏசி படுக்கைகள், மூன்று அடுக்கு.' },
  'code.A': { en: 'AC 2-tier', ta: 'ஏசி 2-அடுக்கு' },
  'code.A.about': { en: 'AC berths, two high.', ta: 'ஏசி படுக்கைகள், இரண்டு அடுக்கு.' },
  'code.H': { en: 'AC first class', ta: 'ஏசி முதல் வகுப்பு' },
  'code.H.about': { en: 'AC cabins.', ta: 'ஏசி அறைகள்.' },
  'code.PC': { en: 'Pantry car', ta: 'சமையல் பெட்டி' },
  'code.PC.about': {
    en: 'Where the food is made. Not for passengers.',
    ta: 'உணவு தயாரிக்கும் இடம். பயணிகளுக்கு அல்ல.',
  },
  'code.PWR': { en: 'Power and luggage car', ta: 'மின்சாரம் மற்றும் சரக்குப் பெட்டி' },
  'code.PWR.about': { en: 'Not for passengers.', ta: 'பயணிகளுக்கு அல்ல.' },
  'code.GRD': { en: 'Guard and luggage car', ta: 'கார்டு மற்றும் சரக்குப் பெட்டி' },
  'code.GRD.about': { en: 'Not for passengers.', ta: 'பயணிகளுக்கு அல்ல.' },
  'code.ENG': { en: 'Engine', ta: 'இன்ஜின்' },
  'code.ENG.about': {
    en: 'The front of the train. We count coaches from here.',
    ta: 'ரயிலின் முன்பகுதி. பெட்டிகளை இங்கிருந்துதான் எண்ணுகிறோம்.',
  },
  'help.find.heading': { en: 'How to find my coach on the platform', ta: 'நடைமேடையில் என் பெட்டியை எப்படிக் கண்டுபிடிப்பது?' },
  'help.find.1': {
    en: 'Read which station the engine points towards, like "The engine is at the end towards Erode".',
    ta: 'இன்ஜின் எந்த நிலையத்தின் பக்கம் இருக்கிறது என்று படியுங்கள். உதாரணம்: "இன்ஜின் ஈரோடு பக்கம் இருக்கும்".',
  },
  'help.find.2': {
    en: 'Ask anyone on the platform which way that station is.',
    ta: 'அந்த நிலையம் எந்தப் பக்கம் என்று நடைமேடையில் யாரிடமாவது கேளுங்கள்.',
  },
  'help.find.3': { en: 'Count the coaches back from that end.', ta: 'அந்தப் பக்கத்திலிருந்து பெட்டிகளை எண்ணுங்கள்.' },
  'help.find.4': {
    en: 'Check the display board, because the order can change on the day.',
    ta: 'அறிவிப்புப் பலகையைப் பாருங்கள். வரிசை அன்றைய நாளில் மாறலாம்.',
  },
  'help.late.heading': { en: 'If the train is late', ta: 'ரயில் தாமதமானால்' },
  'help.late.text': {
    en: 'When the train stops at a station, choose that station and tap "We are at this station now". The times for the stops after it will move.',
    ta: 'ரயில் ஒரு நிலையத்தில் நின்றதும், அந்த நிலையத்தைத் தேர்ந்தெடுத்து "இப்போது இந்த நிலையத்தில் இருக்கிறோம்" என்பதைத் தொடுங்கள். அடுத்த நிறுத்தங்களின் நேரங்கள் மாறும்.',
  },
  'help.warnings.heading': { en: "If I don't hear a warning", ta: 'அறிவிப்பு கேட்கவில்லை என்றால்' },
  'help.warnings.1': {
    en: 'Keep this page open and the screen on. Warnings stop when the phone locks.',
    ta: 'இந்தப் பக்கத்தைத் திறந்தே வையுங்கள், திரையை அணைக்காதீர்கள். போன் பூட்டப்பட்டால் அறிவிப்புகள் வராது.',
  },
  'help.warnings.2': {
    en: 'Tap "Turn on sound" once. Phones don\'t let a page make sound until you do.',
    ta: '"ஒலியை இயக்கு" என்பதை ஒருமுறை தொடுங்கள். அதுவரை போன் இந்தப் பக்கத்தை ஒலி எழுப்ப விடாது.',
  },
  'help.warnings.3': {
    en: 'If you might fall asleep, set a normal alarm on your phone too.',
    ta: 'தூங்கிவிடலாம் என்று நினைத்தால், போனில் ஒரு அலாரமும் வையுங்கள்.',
  },
  'help.unknown.heading': { en: "What this site doesn't know", ta: 'இந்தத் தளத்துக்குத் தெரியாதவை' },
  'help.unknown.1': {
    en: 'Where your train is right now. It works from the timetable and what you tell it.',
    ta: 'உங்கள் ரயில் இப்போது எங்கே இருக்கிறது என்பது. கால அட்டவணையையும் நீங்கள் சொல்வதையும் வைத்தே இது கணக்கிடுகிறது.',
  },
  'help.unknown.2': {
    en: 'Changes to platforms or coach order on the day.',
    ta: 'அன்றைய நாளில் நடைமேடையிலோ பெட்டி வரிசையிலோ ஏற்படும் மாற்றங்கள்.',
  },
  'help.unknown.3': {
    en: 'Your ticket or PNR. It never asks for them.',
    ta: 'உங்கள் டிக்கெட் அல்லது PNR. இந்தத் தளம் அவற்றைக் கேட்காது.',
  },
};
