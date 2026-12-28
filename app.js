const STORAGE_KEY = "my-road-to-rome-v1";

const JOURNEYS = [
  { id: "curious", title: "I'm curious about Catholicism", detail: "Something has drawn me here, and I want a gentle place to begin." },
  { id: "considering", title: "I'm seriously considering becoming Catholic", detail: "I want to understand the faith before I take the next step." },
  { id: "ocia", title: "I'm currently attending OCIA", detail: "I'm walking with a parish and want a companion between sessions." },
  { id: "sacraments", title: "I'm preparing to receive the Sacraments", detail: "Baptism, Confirmation, or First Communion is drawing near." },
  { id: "returning", title: "I'm returning to the Catholic Church", detail: "I want to find my way home with patience and clarity." },
  { id: "deepen", title: "I'm already Catholic and want to deepen my faith", detail: "I know the path, and I want to walk it more attentively." },
  { id: "finding", title: "I'm still finding my way", detail: "I don't have to have it all figured out yet." },
];

const JOURNEY_PATHS = {
  curious: {
    kicker: "A gentle beginning",
    title: "Start by seeing, listening, and praying.",
    welcome: "Curiosity is a good place to begin. You do not need answers yet, and you do not have to decide anything today.",
    note: "Begin with one Mass, one church, and one short prayer. Let the rest wait until you are ready.",
    steps: [
      { title: "Prepare for a first Mass", body: "What to wear, where to sit, and what happens when you arrive.", go: "first-mass" },
      { title: "Look around a parish church", body: "See the font, nave, ambo, altar, and tabernacle before you visit.", go: "church" },
      { title: "Learn the Sign of the Cross", body: "A short prayer that begins almost every Catholic prayer.", prayer: "sign" },
      { title: "God and the desire for faith", body: "The Catechism begins with the heart that is already looking for God.", ccc: "god-faith" },
      { title: "See the inquiry period", body: "A time of first encounter, where questions are welcome.", go: "ocia", ociaPeriod: "inquiry" },
      { title: "Learn how to begin with a parish", body: "Finding a church, the first conversation, and the quiet first yes.", go: "begin-ocia" },
      { title: "Write what drew you here", body: "A private note can keep the first questions without rushing them.", go: "journal" },
    ],
  },
  considering: {
    kicker: "Understanding before the next step",
    title: "Take the faith slowly and honestly.",
    welcome: "Considering the Catholic Church is serious work. Understanding can come before any public step, and no one should rush your conscience.",
    note: "Learn what the Church believes, how she worships, and what OCIA is for. Your questions belong in this path.",
    steps: [
      { title: "The journey of Christian initiation", body: "How the Church walks with adults toward the sacraments.", ccc: "initiation-journey" },
      { title: "Jesus Christ", body: "The heart of the Creed: true God and true man.", ccc: "jesus" },
      { title: "Follow the shape of the Mass", body: "Stand, sit, kneel as able, and learn the little gestures.", go: "mass" },
      { title: "Learn the Apostles' Creed", body: "A short profession of the faith you will hear the Church confess.", prayer: "apostles-creed" },
      { title: "Walk the OCIA path", body: "See how inquiry, formation, and the sacraments fit together.", go: "ocia", ociaPeriod: "inquiry" },
      { title: "Learn how to begin OCIA", body: "Finding a parish, asking for the first conversation, and bringing your questions.", go: "begin-ocia" },
      { title: "Write the questions that remain", body: "Keep the honest questions. A catechist can walk through them with you.", go: "journal" },
    ],
  },
  ocia: {
    kicker: "A companion between sessions",
    title: "Walk with your parish, one session at a time.",
    welcome: "You are already walking with a parish. This companion can help between meetings. Your catechist, sponsor, and the rites remain the path.",
    note: "Use the OCIA periods, the matching Catechism pages, and a simple prayer rhythm. Bring questions back to your parish.",
    steps: [
      { title: "Open your OCIA period", body: "Catechumenate, Lent, the sacraments, and mystagogy, with the matching Catechism readings.", go: "ocia", ociaPeriod: "catechumenate" },
      { title: "Read the Catechism for this season", body: "Plain-language pages, with the official paragraph numbers.", go: "catechism" },
      { title: "How the early Christians recognized the Church", body: "A short Fathers path for when the question of the Church arises.", go: "fathers" },
      { title: "Learn the prayers of the Church", body: "Fundamental prayers, the Creed, and the prayers you will hear at Mass.", go: "prayers" },
      { title: "Follow along at Mass", body: "Practice the shape of Sunday worship before you sit in the pew.", go: "mass" },
      { title: "Walk through the Easter Vigil", body: "See how the Church keeps watch, and how initiation often unfolds on that night.", go: "vigil" },
      { title: "Walk through Holy Thursday and Good Friday", body: "The days of the Triduum that lead into the Easter Vigil.", go: "triduum" },
      { title: "Learn a first path through Scripture", body: "A simple way to read the Gospel, pray with it, and hear it at Mass.", go: "scripture" },
      { title: "Write what stayed with you after a session", body: "A private journal can hold what you want to ask next time.", go: "journal" },
    ],
  },
  sacraments: {
    kicker: "When the sacraments draw near",
    title: "Prepare with prayer, not with performance.",
    welcome: "Baptism, Confirmation, or First Communion may be close. The Church prepares people by prayer, conversion, and the parish rites.",
    note: "Stay close to your catechist. These pages can help you pray and understand what you are about to receive.",
    steps: [
      { title: "Purification and Enlightenment", body: "The Lenten season of prayer and preparation before the sacraments.", go: "ocia", ociaPeriod: "purification" },
      { title: "Walk the Stations of the Cross", body: "A gentle Lent prayer that follows Jesus to the Cross.", go: "stations" },
      { title: "Baptism", body: "The gateway to Christian life, for those preparing to be baptized.", ccc: "baptism" },
      { title: "Walk through Baptism", body: "A gentle guide to the font, the water, and becoming a child of God.", go: "baptism" },
      { title: "Confirmation", body: "The gift of the Holy Spirit that strengthens Baptism.", ccc: "confirmation" },
      { title: "Walk through Confirmation", body: "A gentle guide to the sealing with the Holy Spirit.", go: "confirmation" },
      { title: "The Eucharist", body: "The source and summit of Christian life.", ccc: "eucharist" },
      { title: "Walk through Holy Communion", body: "A gentle guide to preparing, approaching the altar, and receiving Christ.", go: "communion" },
      { title: "Walk through the Easter Vigil", body: "The night when Baptism, Confirmation, and first Holy Communion often happen together.", go: "vigil" },
      { title: "Walk through reception into full communion", body: "For those already baptized, who keep that Baptism and profess the Catholic faith.", go: "reception" },
      { title: "Penance and Reconciliation", body: "Many candidates celebrate Penance before Confirmation and Holy Communion.", ccc: "penance" },
      { title: "Walk through Confession", body: "A gentle guide to preparing, confessing, and receiving God's mercy.", go: "confession" },
      { title: "Learn the Our Father", body: "The prayer Jesus taught, often handed on as the sacraments draw near.", prayer: "our-father" },
      { title: "Follow the Mass you will soon share more fully", body: "Practice the responses and the little gestures.", go: "mass" },
    ],
  },
  returning: {
    kicker: "Finding the way home",
    title: "Come back with patience and clarity.",
    welcome: "Returning to the Church can be quiet and slow. Mercy comes first. You do not have to rebuild everything in a day.",
    note: "Begin with Reconciliation, Sunday Mass, and a simple daily prayer. A priest or parish can help with the next practical steps.",
    steps: [
      { title: "Walk through Confession", body: "Mercy comes first. These pages show what happens, one step at a time.", go: "confession" },
      { title: "Penance and Reconciliation", body: "The sacrament that reconciles a person with God and the Church.", ccc: "penance" },
      { title: "Learn the Act of Contrition", body: "A prayer of sorrow and trust as you prepare to come home.", prayer: "contrition" },
      { title: "Prepare for Mass again", body: "What to expect when you return to a parish, even after a long time away.", go: "first-mass" },
      { title: "Follow the shape of the Mass", body: "The responses and gestures may feel familiar, or newly learned.", go: "mass" },
      { title: "Receive Holy Communion again", body: "A quiet guide to approaching the altar after time away.", go: "communion" },
      { title: "Begin a simple daily rhythm", body: "The Sign of the Cross, a morning offering, and an evening examen.", go: "rhythm" },
      { title: "Pray the Divine Mercy Chaplet", body: "A prayer of trust in Christ's mercy, often prayed at 3 p.m.", prayer: "divine-mercy-chaplet" },
      { title: "The Church", body: "One, holy, catholic, and apostolic: the family you are returning to.", ccc: "church" },
    ],
  },
  deepen: {
    kicker: "Walking more attentively",
    title: "You already know the road. Walk it with care.",
    welcome: "You are already Catholic. Deepening the faith is often a matter of attention: prayer, the Sunday Mass, and the teaching of the Church.",
    note: "Choose one practice and keep it. Depth usually grows by returning, not by rushing.",
    steps: [
      { title: "Keep a simple daily rhythm", body: "Morning offering, a pause at the Hour of Mercy, and an evening examen.", go: "rhythm" },
      { title: "Return to Confession", body: "A quiet way to keep receiving mercy and beginning again.", go: "confession" },
      { title: "Mystagogy", body: "The season of unfolding the mysteries, which remains a pattern for every Catholic.", go: "ocia", ociaPeriod: "mystagogy" },
      { title: "Open the Catechism companion", body: "Return to a topic you want to understand more clearly.", go: "catechism" },
      { title: "Pray the Divine Mercy Chaplet", body: "A prayer many Catholics keep close in ordinary weeks.", prayer: "divine-mercy-chaplet" },
      { title: "Walk through the Rosary", body: "A simple way to pray the mysteries of Christ's life with Mary.", go: "rosary" },
      { title: "Make a visit to the Blessed Sacrament", body: "A quiet adoration before Christ present in the Eucharist.", go: "adoration" },
      { title: "Read the early Church Fathers", body: "Short witnesses to how the first Christians recognized the Church.", go: "fathers" },
      { title: "Write what God is showing you", body: "A private journal can keep the fruit of prayer and Mass.", go: "journal" },
    ],
  },
  finding: {
    kicker: "No need to have it figured out",
    title: "One small step is enough for today.",
    welcome: "You may not know where you stand yet. That is allowed. You can look, listen, and rest without naming the whole journey.",
    note: "Start with a church, a word, or a short prayer. When you are ready, you can choose a clearer path.",
    steps: [
      { title: "Look around a parish church", body: "See the places of Baptism, the Word, the altar, and the tabernacle.", go: "church" },
      { title: "Look up a Church word", body: "Narthex, ambo, tabernacle, and other words you may hear.", go: "language" },
      { title: "Learn the Sign of the Cross", body: "A short prayer you can try without committing to anything else.", prayer: "sign" },
      { title: "Prepare for a first Mass", body: "If you visit, these pages can make the first Sunday less unfamiliar.", go: "first-mass" },
      { title: "Learn how to begin with a parish", body: "A gentle first step if you want to ask a Catholic church about the faith.", go: "begin-ocia" },
      { title: "What prayer is", body: "Prayer is a relationship with God, not a test you have to pass.", ccc: "prayer" },
      { title: "Write what you are noticing", body: "A private note can hold the questions while they are still forming.", go: "journal" },
    ],
  },
};

const MASS_STEPS = [
  {
    part: "Arriving",
    posture: "Pause",
    title: "Holy water and the Sign of the Cross",
    body: "Many people dip their fingers in holy water near the entrance, then make the Sign of the Cross. This recalls Baptism and begins prayer with the Trinity.",
    you: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    prayer: "sign",
    why: "Holy water is a reminder that Christian life begins in Baptism. If the font is empty or you are unsure, you may simply enter quietly.",
    little: "Watch for the small basin by the door. A simple touch of water and a Sign of the Cross is enough.",
    parish: "Some churches place the holy water font in the narthex. Others keep it just inside the nave.",
    ccc: "sacramentals",
  },
  {
    part: "Arriving",
    posture: "Reverence",
    title: "Genuflect toward the tabernacle",
    body: "Catholics genuflect by bending the right knee toward the tabernacle, where the Blessed Sacrament is reserved. Look for a red sanctuary lamp nearby.",
    you: "A quiet moment of reverence is enough if kneeling is difficult.",
    why: "The tabernacle holds consecrated Hosts. The red lamp is a sign that Christ is present there.",
    little: "If you cannot kneel, a profound bow is a fitting reverence.",
    parish: "The tabernacle may be behind the altar, to one side, or in a separate chapel. Follow the sanctuary lamp.",
    ccc: "eucharist",
  },
  {
    part: "Introductory Rites",
    posture: "Stand as able",
    title: "The Sign of the Cross begins Mass",
    body: "When the priest greets the people in the name of the Trinity, the whole assembly makes the Sign of the Cross and answers Amen.",
    you: "Amen.",
    why: "Mass begins by placing the whole prayer under the name of the Father, the Son, and the Holy Spirit.",
    little: "Stand when the priest and servers enter, unless standing is hard for you.",
    parish: "Some parishes begin with a hymn. Follow the people around you, or remain as you are.",
  },
  {
    part: "Introductory Rites",
    posture: "Stand as able",
    title: "The greeting",
    body: "The priest greets the assembly. The people respond. This is a prayerful exchange, not a casual hello.",
    you: "And with your spirit.",
    why: "The greeting asks the Lord to be with the priest and the people as they worship together.",
    little: "If you miss a response, stay peaceful. Listening is also a way of taking part.",
    parish: "The exact wording can vary slightly with the approved translation used in your country.",
  },
  {
    part: "Introductory Rites",
    posture: "Stand as able",
    title: "The Confiteor",
    body: "The Church begins by asking God's mercy. During the Confiteor, many people strike their breast lightly at the words of personal fault.",
    you: "Lord, have mercy.",
    prayer: "confiteor",
    why: "We come to worship honestly, asking for mercy before we listen and offer.",
    little: "A light tap on the chest is a sign of sorrow, not a performance.",
    parish: "Some Masses use a shorter penitential form. Watch the priest and the people.",
  },
  {
    part: "Introductory Rites",
    posture: "Stand as able",
    title: "The Gloria",
    body: "On many Sundays the Church sings or says the Gloria, a hymn of praise to God. In Advent and Lent it is usually omitted.",
    you: "Glory to God in the highest.",
    why: "The Gloria gives glory to the Father, the Son, and the Holy Spirit before the Church listens to the readings.",
    little: "If the Gloria is sung, you may join as you are able, or listen. Listening is still prayer.",
    parish: "Some parishes sing the Gloria. Others speak it. Follow the people around you.",
    ccc: "liturgy",
  },
  {
    part: "Liturgy of the Word",
    posture: "Sit",
    title: "The readings",
    body: "Sit for the first reading and the psalm. The reader ends by inviting the people to acknowledge the word.",
    you: "Thanks be to God.",
    why: "God speaks first. The Church listens before she answers.",
    little: "You do not need a missal to listen well. Follow along if you have one, or simply receive the reading.",
    parish: "Some churches use a hymnal, a missalette, or a projection screen.",
  },
  {
    part: "Liturgy of the Word",
    posture: "Stand as able",
    title: "The Gospel",
    body: "Stand for the Gospel. Many people trace three small crosses on the forehead, lips, and heart.",
    you: "Glory to you, O Lord.",
    why: "The three crosses ask that the Gospel be in the mind, on the lips, and in the heart.",
    little: "A small cross with the thumb is enough. If you forget, simply stand with attention.",
    parish: "On some days a deacon proclaims the Gospel. The posture stays the same.",
  },
  {
    part: "Liturgy of the Word",
    posture: "Sit",
    title: "The homily",
    body: "After the Gospel, sit for the homily. This is a time to listen, not to take notes unless that helps you pray.",
    you: "Listen quietly.",
    why: "The homily helps the Scriptures speak to this community today.",
    little: "It is all right not to understand every sentence. Bring one line home with you.",
    parish: "Homily length and style vary from parish to parish.",
  },
  {
    part: "Liturgy of the Word",
    posture: "Stand as able",
    title: "The Creed",
    body: "The assembly stands to profess the faith. At the words about the Incarnation, a profound bow is made.",
    you: "I believe.",
    why: "The Creed is the Church's shared faith, spoken aloud together.",
    little: "Bow from the waist at the Incarnation, then stand upright again.",
    parish: "Some Masses use the Apostles' Creed, especially in certain seasons.",
    ccc: "jesus",
    prayer: "nicene-creed",
  },
  {
    part: "Liturgy of the Eucharist",
    posture: "Sit, then stand",
    title: "The gifts are prepared",
    body: "The altar is prepared and the gifts are brought forward. The people usually sit, then stand for the prayer that follows.",
    you: "Blessed be God for ever.",
    why: "Bread and wine are brought to the altar so they may become the Body and Blood of Christ.",
    little: "If a collection is taken, you may give or simply pass the basket. No one is watching to measure you.",
    parish: "Music, silence, or both may accompany the preparation of the gifts.",
  },
  {
    part: "Liturgy of the Eucharist",
    posture: "Stand as able",
    title: "The Holy, holy",
    body: "The people join the angels in praising God. Then the assembly kneels as able for the Eucharistic Prayer.",
    you: "Holy, holy, holy.",
    why: "This acclamation joins heaven and earth as the Church prepares for the consecration.",
    little: "Stand for the Holy, holy, then kneel as able when the Eucharistic Prayer begins.",
    parish: "Some parishes sing the Holy, holy. Others speak it. Follow the music or the people near you.",
    ccc: "eucharist",
  },
  {
    part: "Liturgy of the Eucharist",
    posture: "Kneel as able",
    title: "The Eucharistic Prayer",
    body: "The assembly kneels as able. This is the heart of the Mass: the Church offers herself with Christ to the Father.",
    you: "Pray in silence and attention.",
    why: "Catholics believe the bread and wine become the Body and Blood of Christ. This is called the Eucharist.",
    little: "If kneeling is painful, sit or stand reverently. God sees the offering of the heart.",
    parish: "Some churches have kneelers, others do not. Do what you can without embarrassment.",
    ccc: "eucharist",
  },
  {
    part: "Liturgy of the Eucharist",
    posture: "Stand as able",
    title: "The mystery of faith",
    body: "After the consecration, the priest invites the people to proclaim the mystery of faith. The assembly answers, then the Eucharistic Prayer continues.",
    you: "Join the people's acclamation, or listen with reverence.",
    why: "The Church remembers Christ's death and resurrection and looks for his coming in glory.",
    little: "If you do not know the words yet, listen. The missalette or the people nearby can help.",
    parish: "The wording of this acclamation can vary. Follow the parish text.",
    ccc: "eucharist",
  },
  {
    part: "Communion Rite",
    posture: "Stand as able",
    title: "The Our Father and the Sign of Peace",
    body: "The assembly stands for the Lord's Prayer. Then the priest invites a sign of peace, often a handshake or a simple bow to those nearby.",
    you: "Offer a simple greeting of peace.",
    why: "Communion is prepared by reconciliation and shared prayer.",
    little: "A nod and a quiet 'Peace be with you' is enough. You do not have to greet the whole church.",
    parish: "The way peace is exchanged can be more reserved or more warm, depending on the parish.",
    ccc: "our-father",
    prayer: "our-father",
  },
  {
    part: "Communion Rite",
    posture: "Kneel as able",
    title: "The Lamb of God",
    body: "The Church asks the Lamb of God for mercy and peace. Then the priest shows the Host and invites the people to Communion.",
    you: "Lamb of God, have mercy on us.",
    why: "Jesus is the Lamb of God who takes away the sins of the world. The Church asks for mercy before receiving him.",
    little: "Many people kneel as able for this prayer. If kneeling is hard, sit or stand reverently.",
    parish: "Some parishes sing the Lamb of God for a longer time while the Host is broken.",
    ccc: "eucharist",
  },
  {
    part: "Communion Rite",
    posture: "Follow as able",
    title: "Holy Communion",
    body: "Those who are Catholic and prepared to receive may go forward. If you are not yet Catholic, you may remain in the pew and pray, or come forward with arms crossed for a blessing if that is the custom.",
    you: "If you receive: Amen. If you do not: stay and pray.",
    why: "The Church asks that Holy Communion be received by Catholics who are prepared. Waiting is a respectful part of the journey, not a rejection.",
    little: "Watch the person ahead of you. Hands or tongue may be used to receive, according to the norms of the Church.",
    parish: "Some parishes offer Communion under both species. Others offer the Host alone. A blessing for those not receiving is common in many places, but not everywhere.",
    ccc: "eucharist",
  },
  {
    part: "Concluding Rites",
    posture: "Stand as able",
    title: "Blessing and dismissal",
    body: "The priest blesses the people and sends them forth. Mass ends so that Christian life can continue in the world.",
    you: "Thanks be to God.",
    why: "The dismissal is a sending: go and live what you have received.",
    little: "Remain until the closing hymn or procession has begun, unless you must leave.",
    parish: "Some people stay to pray after Mass. You are welcome to do that too.",
    prayer: "anima-christi",
  },
];

const FIRST_MASS = [
  { title: "What should I wear?", body: "Modest, clean, and comfortable is enough. You do not need special clothing for a first visit." },
  { title: "Where should I sit?", body: "Sit where you can see and hear. A place near the middle or side is fine. Arrive a little early if you can." },
  { title: "What if I cannot kneel?", body: "Stand, sit, or bow as you are able. The Church asks for reverence, not for physical strain." },
  { title: "Am I even allowed to be here?", body: "Yes. Visitors are welcome at Mass. You do not have to be Catholic to attend and pray." },
  { title: "What do I do during Communion?", body: "If you are not yet receiving, remain in prayer or follow local custom for a blessing. Your presence is still a gift." },
];

const COMMUNION_QUESTIONS = [
  { title: "Who can receive Holy Communion?", body: "Catholics who have received the sacraments of initiation, or who have been received into full communion, may receive. The Church asks that a person not be conscious of grave sin, and that they have fasted for one hour." },
  { title: "What if I am not yet Catholic?", body: "You are welcome at Mass. You may remain in the pew and pray, or come forward with arms crossed for a blessing if that is the custom there. Waiting is a respectful part of the journey." },
  { title: "Do I receive on the tongue or in the hand?", body: "Both are permitted. You may choose. If you receive in the hand, place one hand under the other, receive the Host, and consume it at once." },
  { title: "What if I cannot walk forward easily?", body: "Tell an usher or the priest. Holy Communion can be brought to you in the pew." },
  { title: "What if I am anxious about doing it wrong?", body: "Watch the person ahead of you. Bow, answer Amen, and receive. Reverence matters more than perfect memory of every gesture." },
];

const COMMUNION_STEPS = [
  {
    part: "Before Mass",
    title: "Prepare your heart",
    body: "Come to Mass hoping to receive Christ. A short prayer is enough. If you are conscious of grave sin, go to Confession first.",
    you: "Lord, I am not worthy, yet I trust your mercy. Help me receive you with faith.",
    why: "Holy Communion is a meeting with Christ himself. Preparation helps the heart stay honest and attentive.",
    little: "A few quiet minutes before Mass is enough. You do not need a long speech.",
    parish: "Some parishes invite a brief prayer of preparation. Your own short prayer is enough.",
    prayer: "come-holy-spirit",
    ccc: "eucharist",
  },
  {
    part: "Before Mass",
    title: "Keep the Eucharistic fast",
    body: "The Church asks Catholics to fast from food and drink for one hour before receiving Holy Communion. Water and medicine are allowed. Illness is taken into account.",
    you: "I can keep this hour as a quiet preparation.",
    why: "Fasting is a small bodily yes that helps the heart stay ready.",
    little: "If you ate recently and are unsure, you may still come to Mass. Ask a priest if you need help deciding whether to receive.",
    parish: "This fast is for receiving Communion. If you are not receiving, you may still attend Mass after eating.",
  },
  {
    part: "At Mass",
    title: "Join the Communion procession",
    body: "After the Lamb of God and the priest's invitation, those receiving come forward in the parish's usual way.",
    you: "I can wait my turn and walk with reverence.",
    why: "The procession is a shared going-forth to receive the one Bread.",
    little: "If there is an usher, follow their lead. Leave a little space between people.",
    parish: "Some parishes come row by row. Others come from the sides. Follow the people near you.",
  },
  {
    part: "At Mass",
    title: "Make a bow of reverence",
    body: "In the United States, Holy Communion is usually received standing, unless you wish to kneel. Make a simple bow before you receive.",
    you: "A bow of the head is enough.",
    why: "The bow honors Christ present in the Eucharist.",
    little: "If kneeling is difficult, stand and bow as you are able. The Church asks for reverence, not for strain.",
    parish: "Some churches have a Communion rail or kneeler. Follow the parish, or ask.",
  },
  {
    part: "At Mass",
    title: "Receive the Body of Christ",
    body: "The minister shows the Host and says, The Body of Christ. You answer Amen, and receive on the tongue or in the hand. Consume the Host at once.",
    you: "Amen.",
    why: "Amen means yes, it is true. You are professing faith that this is Christ.",
    little: "If you receive in the hand, let the Host be placed in your hand. Do not take it yourself. If a particle falls, tell the minister quietly.",
    parish: "The choice of tongue or hand belongs to the person receiving. Hands should be clean.",
    ccc: "eucharist",
  },
  {
    part: "At Mass",
    title: "The Precious Blood, if offered",
    body: "Some parishes offer the chalice. The minister says, The Blood of Christ. You answer Amen, take the chalice carefully, drink a little, and return it. You may receive the Host alone.",
    you: "Amen.",
    why: "Christ is fully present under each form. Receiving the Host alone is a complete Communion.",
    little: "Do not dip the Host into the chalice yourself. If you cannot drink from the cup, receive the Host only.",
    parish: "Many Sunday Masses offer the Host alone. Follow what is offered that day.",
  },
  {
    part: "At Mass",
    title: "Return to your pew and pray",
    body: "Walk back quietly. Kneel or sit as you are able, and thank Jesus for coming to you.",
    you: "Stay a moment in silent thanks.",
    why: "Thanksgiving keeps Communion from becoming only a procession.",
    little: "If you need to sit, sit. God receives a quiet heart.",
    parish: "Some people kneel after Communion. Others sit if kneeling is hard.",
    prayer: "anima-christi",
  },
  {
    part: "Afterward",
    title: "Live what you have received",
    body: "Communion does not end at the church door. Christ sends you to love God and neighbor in ordinary life. The Church asks Catholics to receive Holy Communion at least once a year, and encourages frequent reception, especially on Sundays.",
    you: "Thank you, Lord. Help me live this gift.",
    why: "The Eucharist is food for the journey, not only a moment inside the liturgy.",
    little: "If you can, stay a minute after Mass before you leave.",
    parish: "Some people return later in the week for Mass or for a visit to the Blessed Sacrament.",
    prayer: "anima-christi",
    ccc: "eucharist",
  },
];

const BAPTISM_QUESTIONS = [
  { title: "Who is baptized?", body: "Baptism is for those who have not yet been baptized. In OCIA, unbaptized adults are called catechumens. Infants are also baptized, with parents and godparents speaking the faith for them." },
  { title: "What if I was already baptized?", body: "Baptism is given only once. If you were already baptized with water in the name of the Trinity, you keep that Baptism. Candidates profess the Catholic faith and usually receive Confirmation and the Eucharist." },
  { title: "What is a godparent or sponsor?", body: "A godparent or sponsor is a practicing Catholic who walks with you, prays for you, and helps you live the faith. Your parish can help if you are still looking for one." },
  { title: "Is it immersion or pouring?", body: "Both are used. The minister may immerse the person or pour water over the head. In either case, water and the words of Baptism belong together." },
  { title: "What if I am nervous?", body: "That is common. The priest or deacon will lead you. Your sponsor stands with you. You do not have to remember every gesture alone." },
];

const BAPTISM_STEPS = [
  {
    part: "Before the day",
    title: "Prepare with the parish",
    body: "Baptism is not a private ceremony. The Church walks with you through prayer, teaching, and the parish rites. Stay close to your catechist, sponsor, and priest.",
    you: "I can keep praying, asking questions, and showing up.",
    why: "Preparation helps the heart say yes to the gift God is already offering.",
    little: "Bring your questions to your sponsor or catechist. No question is too small.",
    parish: "Adults often prepare through OCIA. Families prepare with the parish for an infant Baptism.",
    prayer: "come-holy-spirit",
    ccc: "baptism",
  },
  {
    part: "Before the day",
    title: "A sponsor walks with you",
    body: "A godparent or sponsor stands with you at the font and promises to help you live as a Christian. Choose someone who can pray with you and keep walking after the day itself.",
    you: "I do not have to walk this alone.",
    why: "Faith is received in the Church. A sponsor is a living sign of that companionship.",
    little: "If you do not yet have a sponsor, tell your parish. They can help.",
    parish: "Some parishes ask for one godparent. Others welcome two. Follow your parish.",
  },
  {
    part: "The sacrament",
    title: "Come to the font",
    body: "The celebration happens at the baptismal font, often during Mass. The priest or deacon welcomes you, and the Church gathers around the water.",
    you: "I can come forward and stand with my sponsor.",
    why: "The font is the place of new birth. Holy water at the church door recalls this same beginning.",
    little: "Wear something modest and simple. If water will touch your hair or clothes, that is part of the sign.",
    parish: "Some fonts are near the entrance. Others stand near the sanctuary. Follow the minister.",
    ccc: "baptism",
  },
  {
    part: "The sacrament",
    title: "Renounce sin and profess the faith",
    body: "Before the water, you renounce sin and profess the faith of the Church. Adults speak for themselves. For an infant, parents and godparents speak.",
    you: "I believe.",
    why: "Baptism is a free yes to Christ and a turning away from all that keeps a person from him.",
    little: "If the words leave you, the minister can lead you. A sincere yes is enough.",
    parish: "The profession often follows the Apostles' Creed, in questions and answers.",
    prayer: "apostles-creed",
  },
  {
    part: "The sacrament",
    title: "Water and the words of Baptism",
    body: "The minister baptizes with water in the name of the Father, and of the Son, and of the Holy Spirit. This is the heart of the sacrament.",
    you: "Receive the water with trust.",
    why: "Water and the word together bring about the new birth. Sin is washed away, and a person becomes a child of God and a member of the Church.",
    little: "Stay still and let the minister pour or immerse. You do not have to do anything complicated.",
    parish: "Some parishes immerse. Others pour water three times. Both are true Baptism.",
    prayer: "sign",
    ccc: "baptism",
  },
  {
    part: "The sacrament",
    title: "White garment and candle",
    body: "The newly baptized may be clothed in white and receive a lighted candle from the Easter candle. These signs say: you have put on Christ, and you are to walk as a child of the light.",
    you: "Receive these signs with gratitude.",
    why: "The white garment and the candle help the eyes see what the water has done.",
    little: "Hold the candle carefully. Someone nearby can help if needed.",
    parish: "Some parishes use a full white garment. Others use a white cloth or shawl.",
  },
  {
    part: "If you are already baptized",
    title: "Keep the Baptism you received",
    body: "If you were already baptized with water in the name of the Trinity, the Church does not baptize you again. You keep that Baptism. In OCIA, candidates profess the Catholic faith and usually receive Confirmation and the Eucharist.",
    you: "I can give thanks for the Baptism I already carry.",
    why: "There is one Lord, one faith, one Baptism. The Church honors a true Baptism wherever it was received.",
    little: "If you are unsure whether your Baptism was with water in the name of the Trinity, tell your priest. He can help.",
    parish: "Bring a baptismal certificate if your parish asks for one.",
    ccc: "initiation-journey",
  },
  {
    part: "Afterward",
    title: "Live as a child of God",
    body: "Baptism is a beginning. Confirmation and the Eucharist complete Christian initiation. Then the ordinary life of prayer, Sunday Mass, and love of neighbor begins to unfold.",
    you: "Thank you, Father. Help me live as your child.",
    why: "The grace of Baptism is meant to bear fruit in daily life, not only on the day at the font.",
    little: "Keep the baptismal candle as a reminder, or light a small candle at home when you pray.",
    parish: "Many parishes celebrate adult Baptism at the Easter Vigil, together with Confirmation and Holy Communion.",
    ccc: "baptism",
  },
];

const CONFIRMATION_QUESTIONS = [
  { title: "Who can be confirmed?", body: "Confirmation is for the baptized. A person should profess the faith, be in a state of grace, and be ready to live as a witness of Christ. Many adults receive it with Baptism or when they are received into full communion." },
  { title: "What if I was baptized Catholic but never confirmed?", body: "You can still be confirmed. Speak with your parish. They can help you prepare, even if many years have passed." },
  { title: "Do I need a Confirmation name?", body: "Many people choose a saint's name as a patron. Some dioceses ask for this, and others do not. Follow your parish." },
  { title: "Who is the sponsor?", body: "A sponsor is a confirmed Catholic who walks with you. Often it is a godparent. Your parish can explain who may serve." },
  { title: "What if I have not been to Confession?", body: "If you are conscious of grave sin, go to Confession before Confirmation. The Church asks us to receive this sacrament in a state of grace." },
];

const CONFIRMATION_STEPS = [
  {
    part: "Before the day",
    title: "Prepare with prayer",
    body: "Ask the Holy Spirit to prepare your heart. Confirmation strengthens Baptism and sends you to live as a witness of Christ.",
    you: "Come, Holy Spirit. Help me receive you with faith.",
    why: "Preparation is part of saying yes to the Spirit's gift.",
    little: "A short prayer each day is enough. You do not need a long speech.",
    parish: "Your parish or OCIA group will tell you the dates for rehearsal and the celebration.",
    prayer: "come-holy-spirit",
    ccc: "confirmation",
  },
  {
    part: "Before the day",
    title: "Come in a state of grace",
    body: "If you are conscious of grave sin, celebrate Confession before Confirmation. Frequent Confession is a help for every Catholic, not only on this day.",
    you: "I can bring my sins to Christ's mercy first.",
    why: "Confirmation is a gift of the Spirit. The Church asks us to receive it with a reconciled heart.",
    little: "If you are unsure whether you need to go, ask the priest. He is there to help.",
    parish: "Many parishes offer Confession in the days before Confirmation.",
    ccc: "penance",
  },
  {
    part: "The sacrament",
    title: "Renew your baptismal promises",
    body: "When Confirmation is celebrated apart from Baptism, the rite begins with a renewal of baptismal promises. This shows that Confirmation follows Baptism and completes it.",
    you: "I believe.",
    why: "The Spirit's seal strengthens the yes you, or your godparents, already gave at the font.",
    little: "Answer clearly if you can. If you forget a line, the bishop or priest will lead.",
    parish: "Adults baptized at the Vigil are usually confirmed at once, without a separate renewal.",
    prayer: "apostles-creed",
    ccc: "baptism",
  },
  {
    part: "The sacrament",
    title: "The laying on of hands",
    body: "The bishop, or a priest with the faculty to confirm, extends his hands over those to be confirmed and prays for the outpouring of the Holy Spirit.",
    you: "Stand or kneel as the parish asks, and receive the prayer.",
    why: "Since the time of the apostles, the laying on of hands has been a sign of the gift of the Spirit.",
    little: "Stay still and pray. You do not have to say anything during this prayer.",
    parish: "The bishop is the ordinary minister. In adult initiation, a priest often confirms as well.",
  },
  {
    part: "The sacrament",
    title: "Be sealed with the Holy Spirit",
    body: "The minister anoints your forehead with sacred chrism and says that you are sealed with the gift of the Holy Spirit. You answer Amen. Your sponsor may place a hand on your shoulder.",
    you: "Amen.",
    why: "The anointing marks you as belonging to Christ. Chrism is a sign of consecration, strength, and joy.",
    little: "The oil has a gentle fragrance. It will remain for a little while. That is part of the sign.",
    parish: "The bishop or priest anoints with his thumb. Follow the line, then return to your place.",
    ccc: "confirmation",
  },
  {
    part: "The sacrament",
    title: "Share the sign of peace",
    body: "The rite often ends with a sign of peace. This shows communion with the bishop and with the whole Church.",
    you: "Peace be with you.",
    why: "Confirmation binds a person more closely to the Church and her mission.",
    little: "A simple greeting is enough.",
    parish: "Some celebrations continue at once into the Liturgy of the Eucharist.",
  },
  {
    part: "Often the same day",
    title: "Receive Holy Communion",
    body: "When adults are initiated, Confirmation and the Eucharist belong together with Baptism. Many Confirmation Masses also include Holy Communion.",
    you: "If you receive: Amen.",
    why: "The three sacraments of initiation are one journey: born of water and the Spirit, sealed by the Spirit, and fed with Christ.",
    little: "If you have not yet received Communion, your parish will tell you when that day comes.",
    parish: "Follow the Communion customs of the parish, just as at Sunday Mass.",
    ccc: "eucharist",
  },
  {
    part: "Afterward",
    title: "Live as a witness",
    body: "Confirmation sends you to bear witness to Christ in ordinary life: at home, at work, and in the parish. The Spirit's gift is meant to be lived, not only remembered.",
    you: "Holy Spirit, help me live what I have received.",
    why: "The seal of the Spirit strengthens a person to spread and defend the faith by word and deed.",
    little: "Choose one simple way to pray this week, and keep it.",
    parish: "Mystagogy is the season of unfolding these mysteries after the sacraments. Your parish can keep walking with you.",
    prayer: "come-holy-spirit",
    ccc: "confirmation",
  },
];

const VIGIL_QUESTIONS = [
  { title: "When does the Easter Vigil begin?", body: "The Easter Vigil is the night liturgy of Holy Saturday, the evening before Easter Sunday. It begins after nightfall. This is the high point of the Church's year, and the usual night for adult initiation." },
  { title: "How long is the Vigil?", body: "It is a long liturgy, often two hours or more. There are many readings, the baptismal liturgy, Confirmation when people are being initiated, and Holy Communion. Arrive a little early, and plan to stay." },
  { title: "What if I am being baptized that night?", body: "Your parish will tell you where to stand, what to wear, and when to come forward with your godparent. The priest or bishop leads. You renounce sin, profess the faith, and receive Baptism, Confirmation, and Holy Communion." },
  { title: "What if I was already baptized?", body: "The Church does not baptize you again. Candidates profess the Catholic faith and usually receive Confirmation and the Eucharist. Your parish will tell you whether that happens at the Vigil or on another suitable day." },
  { title: "May I attend if I am not yet Catholic?", body: "Yes. You may gather with the Church, hold a candle, listen to the readings, and pray. If you are not yet able to receive Holy Communion, remain in the pew or follow the local custom for a blessing." },
  { title: "What should I wear or bring?", body: "Modest, comfortable clothing is enough. If you will stand outside for the fire, dress for the weather. If you are being baptized, your parish may provide a white garment. Hold any candle carefully." },
];

const VIGIL_STEPS = [
  {
    part: "Before the night",
    title: "Prepare with the parish",
    body: "The Easter Vigil is the night the Church celebrates the Resurrection and, in many parishes, the sacraments of initiation. Stay close to your catechist, sponsor, and priest. They will tell you the time, the rehearsal, and where you will stand.",
    you: "I can arrive ready to pray and to follow.",
    why: "This night gathers the whole journey: light, Scripture, water, the Spirit, and the Eucharist.",
    little: "Ask any remaining questions at the rehearsal. No question is too small.",
    parish: "Some parishes hold a short practice for those being baptized or received.",
    prayer: "come-holy-spirit",
    ccc: "initiation-journey",
  },
  {
    part: "Holy Saturday night",
    title: "Gather after nightfall",
    body: "The Vigil begins in darkness, after nightfall on Holy Saturday. The Church keeps watch for the Resurrection. A new fire is blessed, and the Easter candle is lit from that fire.",
    you: "I can wait with the Church for the light of Christ.",
    why: "Night is the setting of this feast. The darkness makes the Easter light visible.",
    little: "Dress simply and warmly if you will stand outside. Stay with the people near you.",
    parish: "Some parishes gather outside around the fire. Others begin just inside the church if weather or the building requires it.",
    ccc: "liturgy",
  },
  {
    part: "The Service of Light",
    title: "Follow the Easter candle",
    body: "The Easter candle is carried into the church. The light is shared until the people's candles are lit. Then the Easter Proclamation is sung, a great hymn of praise for this holy night.",
    you: "Hold your candle carefully, and give thanks for the light.",
    why: "Each small flame comes from the one Easter candle. Christ, the light of the world, shares his light with the whole Church.",
    little: "Tip the unlit candle toward the lit one, then hold yours upright. Keep the flame away from hair and clothing, because wax can drip.",
    parish: "Some people sit after the proclamation and set their candles aside. Follow the parish.",
    ccc: "liturgy",
  },
  {
    part: "The Liturgy of the Word",
    title: "Hear the story of salvation",
    body: "The Church reads from the Old Testament, often at length. These readings tell of creation, Abraham, the Exodus, and the prophets. Psalms and prayers follow. The night asks for time.",
    you: "Sit, listen, and let the readings prepare your heart.",
    why: "The Lord opens the Scriptures so the Church can recognize his Passover from death to life.",
    little: "You do not have to remember every reading. Stay with the story.",
    parish: "The full Vigil has seven Old Testament readings. A parish may use fewer when pastoral need requires it, while keeping the reading of the Exodus.",
    ccc: "scripture",
  },
  {
    part: "The Liturgy of the Word",
    title: "Gloria, Gospel, and homily",
    body: "After the Old Testament readings, the Gloria returns with joy. The church lights may come on. Then the Church hears the New Testament reading and the Gospel of the Resurrection, and a homily is preached.",
    you: "Stand for the Gospel, and listen.",
    why: "The long waiting of the readings opens into the announcement that Christ is risen.",
    little: "If you have been holding a candle, follow the parish when it is time to set it down.",
    parish: "Bells are often rung at the Gloria on this night.",
    ccc: "jesus",
  },
  {
    part: "The font",
    title: "Come to the water",
    body: "After the homily, the Church prays the Litany of the Saints and blesses the baptismal water. Those to be baptized renounce sin, profess the faith, and are baptized. The newly baptized receive a white garment and a lighted candle. If you were already baptized, you keep that Baptism. The whole Church renews baptismal promises and may be sprinkled with the blessed water.",
    you: "If you are baptized tonight: I believe. If you already carry Baptism: I renew that yes.",
    why: "Easter and Baptism belong together. In the water, a person is joined to Christ's death and Resurrection.",
    little: "If you are coming forward, your godparent stands with you. If water will touch your hair or clothes, that is part of the sign.",
    parish: "Some fonts stand near the entrance. Others are near the sanctuary. Candidates already baptized profess the Catholic faith according to the parish's rite.",
    prayer: "apostles-creed",
    ccc: "baptism",
  },
  {
    part: "The sanctuary",
    title: "Be sealed with the Holy Spirit",
    body: "Those newly baptized, and baptized candidates who are ready, are confirmed. The bishop or priest lays on hands, prays for the Holy Spirit, and anoints the forehead with chrism. You answer Amen.",
    you: "Amen.",
    why: "Confirmation completes baptismal grace and strengthens a person to live as a witness.",
    little: "Your sponsor may place a hand on your shoulder. The fragrance of chrism may remain for a little while.",
    parish: "In adult initiation, a priest often confirms with the faculty of the bishop.",
    prayer: "come-holy-spirit",
    ccc: "confirmation",
  },
  {
    part: "The altar",
    title: "Receive Holy Communion",
    body: "The Mass continues with the Liturgy of the Eucharist. For the newly baptized and those received into full communion, this is the first Holy Communion. The newly initiated may also take part in the prayer of the faithful and in bringing the gifts to the altar.",
    you: "If you receive: Amen.",
    why: "The Eucharist is the climax of initiation and the center of Christian life.",
    little: "Follow the Communion customs of the parish. If you are not yet receiving, remain in prayer.",
    parish: "On this night the Church desires that the faithful receive under both kinds when the bishop permits it. Follow what is offered.",
    ccc: "eucharist",
  },
  {
    part: "Afterward",
    title: "Go in the joy of Easter",
    body: "The Vigil ends, and Easter begins. The newly initiated continue in mystagogy, at least until Pentecost: a season of unfolding the mysteries, returning to Sunday Mass, and learning to live as Catholics.",
    you: "Christ is risen. Help me live what I have received.",
    why: "The sacraments of this night are meant to bear fruit in ordinary life.",
    little: "Stay a moment if you can. Greet your sponsor. Rest, and return for Easter.",
    parish: "The Easter candle remains near the ambo or the altar throughout Easter Time.",
    prayer: "come-holy-spirit",
    ccc: "initiation-journey",
  },
];

const RECEPTION_QUESTIONS = [
  { title: "Who is received into full communion?", body: "Reception into full communion is for a person who was already baptized with water in the name of the Trinity. Candidates profess the Catholic faith. They keep the Baptism they already received." },
  { title: "Will I be baptized again?", body: "A true Baptism is given only once. If you are unsure whether your Baptism was with water in the name of the Trinity, tell your priest. He can help." },
  { title: "When does reception happen?", body: "Candidates may be received on a Sunday or another suitable day, and sometimes at the Easter Vigil. Your parish will tell you the day that fits your readiness." },
  { title: "Do I need Confession first?", body: "Baptized candidates usually celebrate Penance before reception, Confirmation, and Holy Communion. A priest can walk with you through that first Confession." },
  { title: "What if I was baptized Catholic but never confirmed?", body: "You are already Catholic by Baptism. Speak with your parish. They can help you prepare for Confirmation and, if needed, a fuller sharing in the Eucharist." },
];

const RECEPTION_STEPS = [
  {
    part: "Before the day",
    title: "Keep the Baptism you received",
    body: "If you were already baptized with water in the name of the Trinity, the Church honors that Baptism. Reception into full communion is the way a baptized Christian comes fully into the Catholic Church.",
    you: "I can give thanks for the Baptism I already carry.",
    why: "There is one Lord, one faith, one Baptism. The Church does not repeat a true Baptism.",
    little: "Bring a baptismal certificate if your parish asks for one.",
    parish: "If you cannot find a certificate, tell your parish. They can help you look, or guide the next step.",
    ccc: "initiation-journey",
  },
  {
    part: "Before the day",
    title: "Prepare with the parish",
    body: "Candidates usually walk with OCIA, though the path is fitted to a person who is already baptized. Stay close to your catechist, sponsor, and priest.",
    you: "I can keep praying, asking questions, and showing up.",
    why: "Preparation helps the heart say yes to the faith the Church confesses.",
    little: "Your questions belong here. No question is too small.",
    parish: "Some candidates prepare with catechumens. Others meet in a group of their own. Follow your parish.",
    prayer: "come-holy-spirit",
    ccc: "initiation-journey",
  },
  {
    part: "Before the day",
    title: "A sponsor walks with you",
    body: "A sponsor is a confirmed Catholic who prays with you and helps you live the faith after reception. Often this is a godparent or a trusted parishioner.",
    you: "I do not have to walk this alone.",
    why: "Faith is received in the Church. A sponsor is a living sign of that companionship.",
    little: "If you do not yet have a sponsor, tell your parish. They can help.",
    parish: "Your parish can explain who may serve as a sponsor.",
  },
  {
    part: "Before the day",
    title: "Celebrate Confession",
    body: "Many candidates celebrate the sacrament of Penance before reception. Confession is for baptized Christians. The priest is there to help, even if this is your first time.",
    you: "I can bring my sins to Christ's mercy.",
    why: "Reception, Confirmation, and Holy Communion are received with a reconciled heart.",
    little: "If you are nervous, say so. The priest can lead you.",
    parish: "Your parish will tell you when Confession is offered.",
    ccc: "penance",
  },
  {
    part: "The rite",
    title: "Profess the Catholic faith",
    body: "At the rite of reception, you profess the faith of the Catholic Church. The minister receives you into full communion. This is a public yes to the Creed you have been preparing to confess.",
    you: "I believe and profess the Catholic faith.",
    why: "Profession of faith is the candidate's free yes. It joins a baptized Christian fully to the Church's communion of faith, sacraments, and pastoral life.",
    little: "If the longer formula is used, the minister can lead you line by line. A sincere yes is enough.",
    parish: "Some rites use a shorter profession. Follow the priest or deacon.",
    prayer: "apostles-creed",
    ccc: "church",
  },
  {
    part: "The rite",
    title: "Be sealed with the Holy Spirit",
    body: "After reception, candidates are usually confirmed. The bishop or priest lays on hands and anoints the forehead with chrism. You answer Amen. Your sponsor may place a hand on your shoulder.",
    you: "Amen.",
    why: "Confirmation strengthens Baptism and binds a person more closely to the Church and her mission.",
    little: "The fragrance of chrism may remain for a little while. That is part of the sign.",
    parish: "In adult initiation, a priest often confirms with the faculty of the bishop.",
    prayer: "come-holy-spirit",
    ccc: "confirmation",
  },
  {
    part: "The rite",
    title: "Receive Holy Communion",
    body: "The newly received usually share fully in the Eucharist for the first time as Catholics. Follow the Communion customs of the parish, just as at Sunday Mass.",
    you: "Amen.",
    why: "Full communion includes sharing the one table of the Lord with the Catholic Church.",
    little: "If you receive in the hand, let the Host be placed in your hand. Consume it at once.",
    parish: "Some celebrations offer the Host alone. Others offer the chalice as well. Follow what is offered.",
    ccc: "eucharist",
  },
  {
    part: "Afterward",
    title: "Live in full communion",
    body: "Reception is a beginning. Sunday Mass, prayer, Confession, and love of neighbor become the ordinary life of a Catholic. Mystagogy, the season of unfolding the mysteries, can keep walking with you.",
    you: "Thank you, Lord. Help me live the faith I have professed.",
    why: "Full communion is meant to bear fruit in daily life, not only on the day of the rite.",
    little: "Choose one simple prayer this week, and keep it.",
    parish: "Your parish can keep walking with you after reception, even if the rite was quiet.",
    prayer: "come-holy-spirit",
    ccc: "initiation-journey",
  },
];

const BEGIN_QUESTIONS = [
  { title: "Where do I start?", body: "Start with a local Catholic parish. Call or visit, and ask to speak with a priest or the person who helps with OCIA. You do not need to have everything decided before that first conversation." },
  { title: "What if I was already baptized?", body: "Tell the parish. If you were baptized with water in the name of the Trinity, you keep that Baptism. The parish can explain the path for candidates." },
  { title: "Do I need a sponsor right away?", body: "A sponsor usually comes later, as the journey unfolds. If you already know a practicing Catholic who could walk with you, you may mention that. The parish can also help you find someone." },
  { title: "What should I bring to the first conversation?", body: "Bring yourself and your questions. If you have a baptismal certificate, bring it. If you do not, say so. Honesty is enough." },
  { title: "Will I be rushed?", body: "Inquiry is a time of listening and asking. No one should rush your conscience. The parish walks with you at a pace that fits conversion." },
];

const BEGIN_STEPS = [
  {
    part: "Finding a parish",
    title: "Look for a nearby Catholic church",
    body: "OCIA happens in a parish. Find a Catholic church near you, look at the Mass times, and notice whether the parish lists a way to ask about becoming Catholic.",
    you: "I can take one practical step toward a living parish.",
    why: "Faith is learned and lived in a community, with a priest, catechists, and people who pray.",
    little: "A parish website, bulletin, or phone call is enough to begin. You do not need a perfect first visit.",
    parish: "If one parish is hard to reach, another nearby parish or the diocese can help.",
    ccc: "church",
  },
  {
    part: "The first contact",
    title: "Ask for the priest or OCIA director",
    body: "Call the parish office or speak with someone after Mass. Say that you are interested in the Catholic faith, or in OCIA, and ask who can talk with you.",
    you: "I am interested in the Catholic faith. Who can I speak with?",
    why: "A real conversation is the Church's ordinary door. The priest or parish director of initiation can welcome your questions.",
    little: "If you feel shy, write the sentence down and read it. That is allowed.",
    parish: "Some parishes have a set inquiry evening. Others begin with a personal meeting.",
  },
  {
    part: "The first conversation",
    title: "Tell your story simply",
    body: "You can say what drew you, what you hope for, and whether you have been baptized. The parish will listen. This is a beginning, not an examination.",
    you: "I can speak honestly about where I am.",
    why: "The Church walks with a person. Knowing your story helps the parish walk with you well.",
    little: "You may say, I am still finding my way. That is a true and welcome answer.",
    parish: "Bring a baptismal certificate if you have one. If you were never baptized, say that too.",
    ccc: "god-faith",
  },
  {
    part: "Inquiry",
    title: "Listen, ask, and pray",
    body: "Inquiry is the first period of the journey. Questions are welcome. You may attend Mass, meet with others who are exploring, and begin a simple prayer.",
    you: "I can come, listen, and ask what I need to ask.",
    why: "Conversion is the work of God and a free human yes. Inquiry gives that yes time to grow.",
    little: "Keep a short list of questions in your journal or on paper.",
    parish: "Some parishes invite inquirers to a weekly gathering. Others meet one to one at first.",
    prayer: "sign",
    ccc: "initiation-journey",
  },
  {
    part: "Your path",
    title: "Name whether you are baptized",
    body: "If you have never been baptized, you may later become a catechumen and prepare for Baptism. If you were already baptized, you are a candidate and keep that Baptism. The parish will help you see which path is yours.",
    you: "I can tell the truth about my Baptism.",
    why: "The Church honors a true Baptism and does not repeat it. The path is fitted to the person.",
    little: "If you are unsure, tell the priest. He can help.",
    parish: "Bring whatever record you have. The parish can help if the record is missing.",
    ccc: "baptism",
  },
  {
    part: "Companionship",
    title: "A sponsor can come later",
    body: "A sponsor is a practicing Catholic who walks with you. You do not need one before the first conversation. When the time comes, the parish can help.",
    you: "I can begin, and companionship can grow.",
    why: "Faith is received with others. A sponsor is a sign that the Church walks beside you.",
    little: "If a Catholic friend already prays with you, that friendship is a gift. The parish can still guide who serves as sponsor.",
    parish: "Godparents and sponsors have particular roles. Your parish will explain them when you are ready.",
  },
  {
    part: "The next step",
    title: "Stay close, one step at a time",
    body: "After the first conversation, the parish may invite you to inquiry sessions, Sunday Mass, and later rites. You can keep using this companion between meetings. The parish remains the living path.",
    you: "I can take the next step the parish offers, when I am ready.",
    why: "OCIA is a journey of conversion, worship, and parish life. It unfolds over time.",
    little: "Write down the name and phone number of the person who welcomed you.",
    parish: "If you move or travel, tell the parish. They can help you find a community in the next place.",
    ccc: "initiation-journey",
  },
  {
    part: "Afterward",
    title: "Keep the questions, and keep coming",
    body: "Beginning OCIA is often quieter than people expect. You come, you listen, you pray, and you let the Church walk with you. The first yes can be small.",
    you: "Lord, guide my next step.",
    why: "God draws the heart. The parish helps that drawing become a path.",
    little: "If fear comes, bring it to the priest or catechist. You do not have to carry it alone.",
    parish: "Some people wait a little before the next meeting. Stay in touch, and return when you can.",
    prayer: "come-holy-spirit",
  },
];

const ANOINTING_QUESTIONS = [
  { title: "Who can receive Anointing of the Sick?", body: "This sacrament is for a baptized person who is seriously ill, facing a serious operation, or growing frail with age. There is no need to wait until someone is at the point of death." },
  { title: "Who can anoint?", body: "Only a priest or bishop administers Anointing of the Sick. Family and friends pray with the sick person and call for the priest." },
  { title: "Can it be received more than once?", body: "Yes. A person may receive it again if illness returns, or if the same illness becomes more serious." },
  { title: "Is this only for the dying?", body: "The sacrament is for serious illness and the frailty of old age. When death is near, the Church also offers Viaticum, Holy Communion for the last journey." },
  { title: "What if the person cannot go to Confession?", body: "If the sick person can confess, that is a help. If they cannot, the sacrament itself can forgive sins. Tell the priest the person's condition." },
];

const ANOINTING_STEPS = [
  {
    part: "Calling the priest",
    title: "Ask for the sacrament in good time",
    body: "When illness is serious, or frailty is growing, call the parish and ask for a priest. The Church wants to come while the person can still receive the prayer with peace.",
    you: "I can call, or ask someone to call, without waiting for the last hour.",
    why: "Anointing of the Sick is a sacrament of healing and strength. The fitting time comes when serious illness or old age begins to weigh heavily.",
    little: "Tell the parish the person's name, place, and condition. A hospital chaplain can also help.",
    parish: "Some parishes have a priest on call for the sick. Others ask you to leave a message and will return it.",
    ccc: "anointing",
  },
  {
    part: "Preparation",
    title: "Pray, and confess if able",
    body: "The sick person, and those who love them, can pray simply. If the person is able and wishes to confess, the priest can hear Confession before the anointing.",
    you: "Lord Jesus, come with your healing and peace.",
    why: "The sacrament is received with faith. Prayer prepares the heart to be commended to Christ.",
    little: "A short prayer is enough. If the person is weak, others can pray aloud.",
    parish: "If Confession is not possible, the priest can still anoint.",
    prayer: "come-holy-spirit",
    ccc: "penance",
  },
  {
    part: "The celebration",
    title: "The Church gathers around the sick",
    body: "Anointing may take place at home, in a hospital, or in church. The priest greets the person, and a short liturgy of the word and prayer begins. Family and friends may be present.",
    you: "I can welcome the priest and pray with the Church.",
    why: "This is a liturgical celebration of the whole Church, even when it happens beside a bed.",
    little: "Make a quiet space if you can. A small table, a cloth, and room for the priest are a help.",
    parish: "Some parishes also celebrate a communal anointing for many who are sick or elderly.",
    ccc: "anointing",
  },
  {
    part: "The sacrament",
    title: "The laying on of hands",
    body: "The priest lays his hands on the sick person in silence and prays in the faith of the Church. This ancient gesture asks the Holy Spirit to strengthen the one who is ill.",
    you: "Receive the prayer in stillness.",
    why: "The laying on of hands is a sign of blessing, healing, and the Church's care.",
    little: "The person may sit or lie down. Stay nearby and pray.",
    parish: "If several priests are present, the custom can vary. Follow the priest who is leading.",
  },
  {
    part: "The sacrament",
    title: "Anointing with holy oil",
    body: "The priest anoints the forehead and hands with the Oil of the Sick and prays that the Lord will save the person, raise them up, and forgive their sins.",
    you: "Amen.",
    why: "Oil is a sign of the Holy Spirit's strengthening. Christ himself touches the sick through the ministry of the priest.",
    little: "The oil is gentle. It may be wiped afterward if the person wishes.",
    parish: "In some rites other parts of the body may be anointed. Follow the priest.",
    ccc: "anointing",
  },
  {
    part: "Often with the sacrament",
    title: "Holy Communion, or Viaticum",
    body: "If the person can receive, Holy Communion may follow. When death is near, the Eucharist is given as Viaticum, food for the passage from this life to the next.",
    you: "If Communion is received: Amen.",
    why: "The Eucharist is the sacrament of Christ's Passover. It is fitting that it accompany the sick, and that it be the last sacrament of the earthly journey.",
    little: "If the person cannot swallow easily, tell the priest. He will know how to proceed.",
    parish: "A priest or an extraordinary minister may bring Communion to the sick. Anointing itself is given by a priest.",
    ccc: "eucharist",
  },
  {
    part: "The gift",
    title: "Receive peace and courage",
    body: "The hoped-for gift is strength, peace, and courage. If it is God's will, physical healing may also come. Even when the body remains weak, Christ does not leave the person alone.",
    you: "Lord, I trust your mercy.",
    why: "The first grace of this sacrament is the Holy Spirit's help to endure illness or old age in a Christian way, united to Christ's Passion.",
    little: "Tears, silence, or a simple thank-you are all fitting.",
    parish: "Healing of the body is asked for. Spiritual healing is the primary gift.",
    ccc: "anointing",
  },
  {
    part: "Afterward",
    title: "Keep visiting and praying",
    body: "The Church continues to care for the sick after the anointing. Visits, prayer, and ordinary kindness remain. If the illness worsens, the priest may be called again.",
    you: "I can stay near, and ask the parish to keep praying.",
    why: "Christ identifies himself with the sick: I was sick and you visited me. Care for the ill belongs to Christian life.",
    little: "A short visit, a psalm, or quiet company can be a real ministry.",
    parish: "Tell the parish if the person's condition changes, or if Viaticum is needed.",
    prayer: "hail-mary",
    ccc: "anointing",
  },
];

const ROSARY_QUESTIONS = [
  { title: "What is the Rosary?", body: "The Rosary is a Scripture-based prayer. The prayers are simple and repeated, while the heart meditates on mysteries in the life of Jesus and Mary." },
  { title: "Do I need beads?", body: "Beads help you keep count. You can also use your fingers. If you lose your place, begin the decade again quietly. Peace matters more than perfect counting." },
  { title: "Which mysteries do I pray?", body: "Joyful mysteries are traditional on Monday and Saturday. Sorrowful on Tuesday and Friday. Glorious on Wednesday and Sunday. Luminous on Thursday. Advent and Lent have their own Sunday customs. You may also choose the set that fits your prayer today." },
  { title: "Can I pray only one decade?", body: "Yes. A full Rosary is five decades. One decade, prayed slowly, is already a real prayer. Begin where you can." },
  { title: "What if I get distracted?", body: "Return gently to the mystery and the next Hail Mary. Distraction is common. The Rosary teaches the heart to come back." },
];

const ROSARY_SETS = [
  { id: "joyful", title: "Joyful", days: "Monday and Saturday", mysteries: ["The Annunciation", "The Visitation", "The Nativity", "The Presentation in the Temple", "The Finding in the Temple"] },
  { id: "sorrowful", title: "Sorrowful", days: "Tuesday and Friday", mysteries: ["The Agony in the Garden", "The Scourging at the Pillar", "The Crowning with Thorns", "The Carrying of the Cross", "The Crucifixion"] },
  { id: "glorious", title: "Glorious", days: "Wednesday and Sunday", mysteries: ["The Resurrection", "The Ascension", "The Descent of the Holy Spirit", "The Assumption", "The Coronation of Mary"] },
  { id: "luminous", title: "Luminous", days: "Thursday", mysteries: ["The Baptism of the Lord", "The Wedding at Cana", "The Proclamation of the Kingdom", "The Transfiguration", "The Institution of the Eucharist"] },
];

const ROSARY_STEPS = [
  {
    part: "Opening",
    title: "Begin with the Sign of the Cross",
    body: "Hold the crucifix, if you have beads, and begin in the name of the Trinity. The Rosary is prayer with Mary that leads to Christ.",
    you: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    why: "The Sign of the Cross places the whole prayer inside the life of the Trinity and remembers Baptism.",
    little: "Sit or kneel as you are able. A quiet place helps, and a short walk can also become a Rosary.",
    parish: "Some people pray the Rosary alone. Others pray it with a parish group before Mass.",
    prayer: "sign",
    ccc: "mary",
  },
  {
    part: "Opening",
    title: "Creed, Our Father, and three Hail Marys",
    body: "Pray the Apostles' Creed. On the first large bead, pray the Our Father. On the next three beads, pray three Hail Marys, often for faith, hope, and charity. Then pray the Glory Be.",
    you: "I believe. Our Father. Hail Mary.",
    why: "The opening prayers gather the faith of the Church before the mysteries begin.",
    little: "If you are still learning the words, keep the prayer page open beside you.",
    parish: "Some people add a short intention before they begin.",
    prayer: "apostles-creed",
  },
  {
    part: "The mysteries",
    title: "Choose the mysteries for today",
    body: "A Rosary meditates on five mysteries. The Church has a traditional day for each set. Choose the set, then name the first mystery before the decade.",
    you: "I can look at one mystery of Christ's life and stay with it.",
    why: "The Hail Marys are the quiet background. The mystery is what the mind and heart dwell on.",
    little: "A short Scripture verse, or simply the name of the mystery, is enough to begin.",
    parish: "Many parishes also pray the Luminous Mysteries on Thursdays.",
    ccc: "jesus",
  },
  {
    part: "A decade",
    title: "Announce the mystery and pray the Our Father",
    body: "Name the mystery. Then pray one Our Father on the large bead. This begins the decade.",
    you: "Our Father, who art in heaven...",
    why: "The Our Father is the prayer Jesus taught. It opens each meditation.",
    little: "Pause for a breath after naming the mystery. Let the scene come before you.",
    parish: "In a group, one person often announces the mystery and begins the Our Father.",
    prayer: "our-father",
  },
  {
    part: "A decade",
    title: "Ten Hail Marys while meditating",
    body: "On each of the ten beads, pray a Hail Mary. While the words are repeated, keep the mystery in view: Christ's birth, his Passion, his Resurrection, or another scene of his life.",
    you: "Hail Mary, full of grace...",
    why: "The gentle repetition helps the heart grow quiet so the mystery can be contemplated.",
    little: "If your mind wanders, return to the mystery without scolding yourself.",
    parish: "The wording of the Hail Mary may sound slightly different from one prayer book to another. The prayer is the same.",
    prayer: "hail-mary",
    ccc: "mary",
  },
  {
    part: "A decade",
    title: "Glory Be, then the next decade",
    body: "After the ten Hail Marys, pray the Glory Be. Some people also add the Fatima prayer. Then announce the next mystery and continue until five decades are complete.",
    you: "Glory be to the Father, and to the Son, and to the Holy Spirit.",
    why: "Each decade ends in praise of the Trinity, then turns to the next mystery.",
    little: "If you are praying only one decade today, you may go on to the closing prayers.",
    parish: "The Fatima prayer is customary in many places and optional in others.",
    prayer: "glory-be",
  },
  {
    part: "Closing",
    title: "Pray the Hail Holy Queen",
    body: "After five decades, pray the Hail Holy Queen. Many people then add the short verse and prayer that ask Mary to pray for us and ask God that we may imitate the mysteries and receive what they promise.",
    you: "Hail, Holy Queen, Mother of mercy...",
    why: "The closing prayer turns to Mary as mother of mercy and asks her to lead us to Jesus.",
    little: "A prayer to St. Joseph may also follow. Then rest a moment in silence.",
    parish: "Some groups sing the Hail Holy Queen. Others pray it quietly.",
    prayer: "hail-holy-queen",
  },
  {
    part: "Afterward",
    title: "Close with the Sign of the Cross",
    body: "End as you began. The Rosary is meant to bear fruit in ordinary life: humility, courage, hope, and love of neighbor, according to the mysteries you prayed.",
    you: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    why: "Contemplating Christ's life with Mary is meant to shape the way a person lives.",
    little: "If you prayed only part of the Rosary, give thanks for that prayer and return another day.",
    parish: "Some people keep the beads in a pocket as a quiet reminder to pray.",
    prayer: "sign",
    ccc: "prayer",
  },
];

const THURSDAY_QUESTIONS = [
  { title: "When does Holy Thursday begin the Triduum?", body: "The Easter Triduum begins with the evening Mass of the Lord's Supper on Holy Thursday. That Mass remembers the Last Supper, the gift of the Eucharist, and the love of Christ that goes even to the Cross." },
  { title: "Is this an ordinary evening Mass?", body: "The Mass of the Lord's Supper is the Church's usual evening liturgy of Holy Thursday. It begins the three holy days that lead to Easter." },
  { title: "What is the washing of the feet?", body: "After the homily, the priest may wash the feet of some of the faithful. This is a sign of Christ's humble service. It happens where pastoral reasons suggest it." },
  { title: "Why is the Blessed Sacrament carried in procession?", body: "After Communion, the Eucharist is carried to a place of repose. The faithful are invited to spend time in adoration, remembering the Lord who gave himself and then went to the garden." },
  { title: "May I stay after Mass?", body: "Yes. Many people remain for a quiet visit while the Blessed Sacrament is reserved. The church often grows still as the night of the Passion begins." },
];

const THURSDAY_STEPS = [
  {
    part: "Holy Thursday evening",
    title: "The Triduum begins",
    body: "Come to the evening Mass of the Lord's Supper. With this liturgy the Church begins the three holiest days of the year: Holy Thursday, Good Friday, and the Easter Vigil.",
    you: "I can come and keep these holy days with the Church.",
    why: "The Triduum is one celebration of Christ's Passover: his supper, his Cross, and his Resurrection.",
    little: "Arrive a little early. The church may already feel more solemn than an ordinary Sunday.",
    parish: "Some parishes also receive the holy oils blessed at the Chrism Mass. Follow the parish.",
    ccc: "liturgy",
  },
  {
    part: "The Mass",
    title: "The Gloria returns",
    body: "The Mass begins as usual. At the Gloria, the bells are rung. Then they fall silent until the Easter Vigil.",
    you: "Glory to God in the highest.",
    why: "The bells rejoice in the gift of the Eucharist, then keep silence as the Church enters the Passion.",
    little: "Stand for the Gloria, as at Sunday Mass.",
    parish: "The altar may be decorated with flowers, in a way that fits the day.",
    prayer: "sign",
  },
  {
    part: "The Mass",
    title: "Hear the word of the Last Supper",
    body: "The readings tell of the Passover, the gift of the Eucharist, and the washing of the feet. The Creed is omitted. Listen as the Church remembers the night Jesus gave himself.",
    you: "I can listen as God speaks.",
    why: "Holy Thursday joins the table of the Lord with the love that serves.",
    little: "Sit for the readings. Stand for the Gospel.",
    parish: "The Gospel is the washing of the feet from Saint John.",
    ccc: "eucharist",
  },
  {
    part: "The Mass",
    title: "The washing of the feet",
    body: "Where the parish celebrates it, the priest washes the feet of some of the faithful. This recalls Jesus kneeling before his disciples and teaching them to serve.",
    you: "Lord, teach me to love and serve.",
    why: "The washing of the feet is a sign of humble charity, not a performance.",
    little: "If you are asked to have your feet washed, you may accept simply. If you are watching, pray.",
    parish: "The washing of the feet is not required at every Mass of the Lord's Supper. Follow the parish.",
  },
  {
    part: "The Mass",
    title: "Receive the Eucharist",
    body: "The Church remembers that Jesus offered his Body and Blood and gave them to the apostles. Those who can receive come forward as at Sunday Mass.",
    you: "If you receive: Amen.",
    why: "This Mass is first of all the memorial of the gift of the Eucharist.",
    little: "Follow the Communion customs of the parish. If you are not yet receiving, remain in prayer.",
    parish: "Some of the Eucharist is reserved so it can be brought to the sick.",
    ccc: "eucharist",
  },
  {
    part: "After Communion",
    title: "The Blessed Sacrament is carried to repose",
    body: "After Communion, the Eucharist is carried in procession to a place of repose. The Church keeps watch, as the disciples were asked to watch with Jesus.",
    you: "I can follow with reverence, or remain in prayer.",
    why: "The procession honors Christ present in the Eucharist and leads into the night of the Passion.",
    little: "Walk quietly if you join the procession. A simple bow or genuflection is enough.",
    parish: "The place of repose may be a side chapel or another suitable place in the church.",
  },
  {
    part: "After Mass",
    title: "Spend time in adoration",
    body: "The faithful are invited to stay and pray before the Blessed Sacrament. This can be a short visit or a longer watch.",
    you: "Jesus, I adore you. Stay with me.",
    why: "Adoration continues the thanksgiving of the Mass and prepares the heart for Good Friday.",
    little: "A few quiet minutes are enough. You do not need many words.",
    parish: "Some churches keep the place of repose open late. Others close after a set time.",
    prayer: "anima-christi",
    ccc: "eucharist",
  },
  {
    part: "Afterward",
    title: "The altar is stripped",
    body: "At an appropriate time the altar is stripped. The church becomes bare. Holy Thursday leads into Good Friday, when the Church stands at the Cross.",
    you: "I can leave in quiet, and return for the Passion.",
    why: "The stripped altar is a sign that the Church is entering the Lord's Passion.",
    little: "Take holy water if you wish, and keep the night simple.",
    parish: "If Good Friday is celebrated in another church, the Mass ends in the usual way and the Eucharist is placed in the tabernacle.",
    ccc: "liturgy",
  },
];

const FRIDAY_QUESTIONS = [
  { title: "Is there Mass on Good Friday?", body: "The Church does not celebrate Mass on Good Friday. The liturgy is the Celebration of the Lord's Passion: the word, the Cross, and Holy Communion from the Eucharist reserved on Holy Thursday." },
  { title: "When does the liturgy take place?", body: "It usually takes place in the afternoon, often around 3 p.m. A parish may choose another suitable time. Ask for the hour at your church." },
  { title: "Do Catholics fast on Good Friday?", body: "Good Friday is a day of fasting and abstinence for Catholics. Your parish can explain the ages and the practical details." },
  { title: "What do I do at the veneration of the Cross?", body: "People come forward and reverence the Cross with a genuflection, a bow, or a kiss, according to local custom. A simple reverence is enough." },
  { title: "May I attend if I am not yet Catholic?", body: "Yes. You may listen, kneel as able, and pray. If you are not yet able to receive Holy Communion, remain in the pew or follow the local custom for a blessing." },
];

const FRIDAY_STEPS = [
  {
    part: "Good Friday",
    title: "Keep the day of the Cross",
    body: "Good Friday is the day the Church remembers the Passion and death of Jesus. The liturgy is quiet, solemn, and centered on the Cross.",
    you: "Lord Jesus, I come to stand with you at the Cross.",
    why: "The Triduum is one mystery. Holy Thursday's gift of the Eucharist leads to the offering of the Cross.",
    little: "Dress simply. Arrive a little early so you can enter in quiet.",
    parish: "Some parishes also pray the Stations of the Cross earlier in the day.",
    ccc: "jesus",
  },
  {
    part: "The beginning",
    title: "Enter in silence and kneel",
    body: "The priest and deacon come to the bare altar and prostrate or kneel. The people kneel and pray in silence. There is no usual entrance song.",
    you: "I can kneel as I am able, and pray.",
    why: "The silence and the kneeling express the Church's sorrow and love at the Passion.",
    little: "If kneeling is hard, stand or sit with reverence. The Church asks for love, not for strain.",
    parish: "The altar is bare. The tabernacle is empty until the Easter Vigil.",
  },
  {
    part: "Liturgy of the Word",
    title: "Hear the Passion",
    body: "The Church reads from Isaiah and Hebrews, then the Passion according to Saint John. The homily follows. Afterward the people may pray in silence.",
    you: "I can listen to the Passion with a quiet heart.",
    why: "The word of God opens the mystery of the Cross before the Church venerates it.",
    little: "Sit for the first readings. Stand for the Passion. You may sit if standing is hard.",
    parish: "The Passion may be read or sung by several ministers.",
    ccc: "scripture",
  },
  {
    part: "Liturgy of the Word",
    title: "Pray the solemn intercessions",
    body: "The Church prays for herself, for the Pope, for all who believe, for those who do not yet believe, for the Jewish people, and for the needs of the world. The people kneel and stand as invited.",
    you: "Lord, hear our prayer.",
    why: "On Good Friday the Church's prayer stretches out to the whole world for which Christ died.",
    little: "Follow the invitation to kneel and stand. If kneeling is difficult, stand or bow.",
    parish: "A deacon or another minister may announce each intention.",
  },
  {
    part: "The Cross",
    title: "Venerate the Holy Cross",
    body: "The Cross is shown to the people. Then the faithful come forward to reverence it. This is a personal act of love for Christ crucified.",
    you: "We adore you, O Christ, and we bless you, because by your holy Cross you have redeemed the world.",
    why: "The Cross is the sign of Christ's saving love. Veneration is worship of the Lord, not of wood for its own sake.",
    little: "A bow, a genuflection, or a kiss is enough. Follow the parish, and leave space for others.",
    parish: "If the church is very full, the priest may elevate the Cross for all to adore in silence.",
    ccc: "jesus",
  },
  {
    part: "Holy Communion",
    title: "Receive Communion from the reserved Eucharist",
    body: "The Eucharist reserved on Holy Thursday is brought to the altar. After the Our Father, those who can receive come forward. Mass is not celebrated; Communion is given from the sacrament already consecrated.",
    you: "If you receive: Amen.",
    why: "Even on this day of the Cross, the Church feeds her children with the Body of Christ.",
    little: "Follow the Communion customs of the parish. If you are not receiving, remain in prayer.",
    parish: "After Communion the Eucharist is taken to a place prepared outside the church, or placed in the tabernacle if needed.",
    ccc: "eucharist",
  },
  {
    part: "The end",
    title: "Depart in silence",
    body: "After the prayer, the people genuflect to the Cross and leave in silence. The Cross remains, with candles, as a sign of the day.",
    you: "I can keep the silence of the Cross.",
    why: "Good Friday does not rush toward Easter. The Church stays with Jesus in his death.",
    little: "If you wish, stay a moment before the Cross.",
    parish: "Some people remain for private prayer. Others leave quietly.",
  },
  {
    part: "Afterward",
    title: "Wait for the holy night",
    body: "Holy Saturday is a day of waiting at the tomb. The Easter Vigil will begin after nightfall. Keep the day simple, and return for the Resurrection.",
    you: "Lord, I wait with you for the dawn of Easter.",
    why: "The Triduum reaches its high point in the Easter Vigil, when the Church celebrates Christ's passage from death to life.",
    little: "If you are being baptized or received, your parish will tell you when to arrive for the Vigil.",
    parish: "The Easter Vigil is the one great night liturgy of Holy Saturday.",
    ccc: "initiation-journey",
  },
];

const ADORATION_QUESTIONS = [
  { title: "What is Eucharistic Adoration?", body: "Adoration is prayer before Jesus Christ present in the Blessed Sacrament. It can happen before the tabernacle, or when the Host is exposed in a monstrance." },
  { title: "Do I need to stay a whole hour?", body: "A Holy Hour is a beautiful custom. A shorter visit is also a real prayer. Begin with the time you can keep well." },
  { title: "What should I do when I enter?", body: "Genuflect toward the Blessed Sacrament, then sit or kneel. Silence is a gift. You may pray in words or simply remain with Jesus." },
  { title: "What is Benediction?", body: "When the Blessed Sacrament is exposed, the rite often ends with a blessing given with the Eucharist. Follow the priest or deacon." },
  { title: "May I visit if I am not yet Catholic?", body: "Yes. You may enter, genuflect or bow, and pray in silence. Reception of Holy Communion comes later, when the Church asks it." },
];

const ADORATION_STEPS = [
  {
    part: "Arriving",
    title: "Come to the Blessed Sacrament",
    body: "Find the tabernacle or the chapel of adoration. The red lamp is a quiet sign that Christ is present. Come as you are.",
    you: "Jesus, I come to be with you.",
    why: "The Eucharist reserved after Mass makes a visit possible at other hours.",
    little: "Turn your phone to silence. A short visit kept with love is enough.",
    parish: "Some churches have a separate adoration chapel. Others keep the Blessed Sacrament in the main church.",
    ccc: "eucharist",
  },
  {
    part: "Arriving",
    title: "Genuflect, or bow",
    body: "When you come before the Blessed Sacrament, genuflect on the right knee if you are able. If kneeling is hard, a profound bow is a true reverence.",
    you: "I adore you, Jesus, hidden in the Eucharist.",
    why: "The genuflection honors Christ present under the appearance of bread.",
    little: "Look toward the tabernacle or the monstrance. Follow the sanctuary lamp.",
    parish: "The tabernacle may be behind the altar, to one side, or in a chapel.",
  },
  {
    part: "The visit",
    title: "Be still",
    body: "Sit or kneel, and let the first minutes be quiet. Adoration is presence before Jesus, not a task to finish.",
    you: "I can rest in your presence, Lord.",
    why: "Silence helps the heart notice the One who is already there.",
    little: "If your mind wanders, return gently. A simple glance toward the Eucharist is prayer.",
    parish: "Some chapels are silent. Others allow soft prayer. Follow the custom of the place.",
    prayer: "anima-christi",
  },
  {
    part: "The visit",
    title: "Pray simply",
    body: "You may pray the Our Father, the Anima Christi, or a prayer in your own words. You may also bring a need, a thanks, or a sorrow.",
    you: "Lord, I believe. Help my unbelief.",
    why: "Adoration deepens the communion with Christ that begins at Mass.",
    little: "A prayer book is a help. Your own short words are also enough.",
    parish: "Some people pray the Rosary quietly during a visit. Keep the focus on Christ present.",
    prayer: "our-father",
    ccc: "prayer",
  },
  {
    part: "The visit",
    title: "Listen, and read if you wish",
    body: "A short Scripture reading can nourish the visit. The Gospel of the day, or a psalm, is enough. Then return to silence.",
    you: "Speak, Lord. Your servant is listening.",
    why: "The word of God and the Eucharist belong together. Both are Christ giving himself.",
    little: "One verse, read slowly, is better than many pages hurried through.",
    parish: "During exposition, the Church prefers prayer that leads to adoration of Christ present.",
    ccc: "scripture",
  },
  {
    part: "Exposition",
    title: "If the Host is exposed",
    body: "Sometimes the Blessed Sacrament is placed in a monstrance for exposition. The rite is a liturgy of the Church. It often ends with Benediction, a blessing given with the Eucharist.",
    you: "I can kneel as able while the blessing is given.",
    why: "Exposition flows from the Mass and deepens hunger for Communion with Christ.",
    little: "Follow the priest or deacon. A bow of the head during the blessing is enough.",
    parish: "Exposition requires a minister and people present. The Host is never left exposed with no one to adore.",
    ccc: "eucharist",
  },
  {
    part: "Leaving",
    title: "Leave with reverence",
    body: "When you go, genuflect or bow again. Carry the quiet of the visit into the rest of the day.",
    you: "Thank you, Jesus. Stay with me.",
    why: "Adoration is meant to bear fruit in ordinary love of God and neighbor.",
    little: "If others are praying, leave quietly.",
    parish: "Some people make a short visit after Mass. That custom is a gift.",
  },
  {
    part: "Afterward",
    title: "Return when you can",
    body: "A regular visit, even a short one, can become part of the rhythm of faith. Sunday Mass remains the source. Adoration helps the heart stay near the Eucharist.",
    you: "I can come back, even for a few minutes.",
    why: "The Church keeps the Eucharist so the faithful can worship Christ outside Mass as well.",
    little: "Choose one time this week, and keep it if you can.",
    parish: "Ask the parish for adoration hours. Some churches have a Holy Hour each week.",
    prayer: "anima-christi",
    ccc: "eucharist",
  },
];

const STATION_SCENES = [
  { title: "Jesus is condemned to death", body: "Jesus stands before Pilate and is condemned. He remains faithful even when the crowd turns against him.", little: "Ask for courage to love the truth, even when it is costly." },
  { title: "Jesus takes up his Cross", body: "Jesus accepts the Cross. Love does not turn aside from the weight the Father has given him.", little: "Name one duty you can carry today with patience." },
  { title: "Jesus falls the first time", body: "Jesus falls under the Cross, then rises to continue. Weakness does not end the journey.", little: "If you have stumbled, you can begin again." },
  { title: "Jesus meets his Mother", body: "Mary meets her Son on the way. She stays near him in his suffering.", little: "Ask Mary to teach you a faithful heart that does not flee from sorrow." },
  { title: "Simon of Cyrene helps carry the Cross", body: "Simon is pressed into service and helps Jesus carry the Cross. Love often arrives as a shared burden.", little: "Think of one person whose load you could lighten." },
  { title: "Veronica wipes the face of Jesus", body: "Veronica offers a cloth to the suffering face of Jesus. A small mercy is still a real gift.", little: "A kind word or a quiet visit can be enough today." },
  { title: "Jesus falls the second time", body: "The weight of the Cross brings Jesus down again. He continues for love of us.", little: "Perseverance is often quiet. Keep walking." },
  { title: "Jesus meets the women of Jerusalem", body: "Jesus turns to the women who mourn him and calls them to conversion of heart.", little: "Ask what in your own life needs to turn back to God." },
  { title: "Jesus falls the third time", body: "Jesus falls a third time, spent and still loving. He does not abandon the way.", little: "When you feel you cannot go on, ask him to carry you." },
  { title: "Jesus is stripped of his garments", body: "Jesus is stripped of his garments. He gives even his dignity for our salvation.", little: "Ask for freedom from pride, and for reverence toward others." },
  { title: "Jesus is nailed to the Cross", body: "Jesus is nailed to the Cross. His arms are opened for the world.", little: "Stay a moment with this love that does not run away." },
  { title: "Jesus dies on the Cross", body: "Jesus gives his life on the Cross. The Church keeps silence before this gift.", little: "A short silence is a true prayer here." },
  { title: "Jesus is taken down from the Cross", body: "The body of Jesus is taken down and given into the arms of his Mother.", little: "Ask for a tender heart toward those who suffer." },
  { title: "Jesus is laid in the tomb", body: "Jesus is laid in the tomb. The waiting is real, and Easter is already drawing near.", little: "Keep hope. The tomb is not the end of the story." },
];

const STATIONS_QUESTIONS = [
  { title: "What are the Stations of the Cross?", body: "The Stations, also called the Way of the Cross, follow Jesus from his condemnation to his burial. Most churches have fourteen stations on the walls." },
  { title: "When do people pray them?", body: "Many parishes pray the Stations on Fridays in Lent, and on Good Friday. You may also pray them privately whenever you wish." },
  { title: "Do I have to walk to each station?", body: "In church, people often move from station to station. At home, or when walking is hard, you may pray them sitting, looking at the images or simply naming each one." },
  { title: "What do I say?", body: "A common acclamation is: We adore you, O Christ, and we bless you, because by your holy Cross you have redeemed the world. Then pause with the scene." },
  { title: "Can I pray only a few stations?", body: "The full devotion is fourteen stations. If you are beginning, pray slowly, even if you complete only part today." },
];

const STATIONS_STEPS = [
  {
    part: "Beginning",
    title: "Begin the Way of the Cross",
    body: "Make the Sign of the Cross and ask Jesus to let you walk with him. The Stations are a prayer of the Passion, often prayed in Lent.",
    you: "Jesus, let me walk with you to the Cross.",
    why: "The Way of the Cross helps the heart stay with Christ's love, even unto death.",
    little: "You may hold a booklet, or simply look at each image.",
    parish: "A priest, deacon, or lay person may lead the Stations in church.",
    prayer: "sign",
    ccc: "jesus",
  },
  ...STATION_SCENES.map((scene, index) => ({
    part: `Station ${index + 1}`,
    title: scene.title,
    body: scene.body,
    you: "We adore you, O Christ, and we bless you, because by your holy Cross you have redeemed the world.",
    why: "Each station is a meeting with Christ, who loved us to the end.",
    little: scene.little,
    parish: "Some parishes use the traditional stations. Others use a scriptural form. Follow the leader.",
    ccc: "jesus",
  })),
  {
    part: "Closing",
    title: "Rest at the tomb, and hope",
    body: "After the fourteenth station, the Church remembers that the tomb is not the end. The Passion leads to the Resurrection. Close with a short prayer and the Sign of the Cross.",
    you: "Lord Jesus, by your Cross and Resurrection, have mercy on us.",
    why: "The Way of the Cross is a path of love that looks toward Easter.",
    little: "If you prayed in church, leave quietly. If you prayed at home, sit a moment in silence.",
    parish: "On Good Friday the Stations often lead into the day's silence and the wait for the Vigil.",
    prayer: "sign",
    ccc: "jesus",
  },
];

const MARRIAGE_QUESTIONS = [
  { title: "What is Catholic marriage?", body: "Marriage is a covenant between a man and a woman, ordered to their good and to the gift of children. Between baptized persons, Christ has raised this covenant to the dignity of a sacrament." },
  { title: "Who celebrates the sacrament?", body: "The spouses themselves are the ministers of the sacrament. They give consent. A priest or deacon assists, and the Church receives their vows." },
  { title: "When should we speak with the parish?", body: "Speak with the parish as early as you can, often many months before a hoped-for date. Preparation takes time, and the parish can guide the next steps." },
  { title: "What if one of us was married before?", body: "Tell the parish. The Church needs to know whether a previous bond still exists. The priest can explain the process with patience and care." },
  { title: "What if my fiancé is not Catholic?", body: "A Catholic may marry a baptized Christian who is not Catholic, or a person who is not baptized, when the Church's requirements are met. The parish will explain what is needed." },
];

const MARRIAGE_STEPS = [
  {
    part: "The gift",
    title: "A covenant of the whole of life",
    body: "Christian marriage is more than a contract or a celebration. A man and a woman give themselves to each other in a lifelong covenant, open to love and to the gift of children.",
    you: "Lord, teach us to love as you love.",
    why: "Marriage between the baptized is a sacrament: a sign of Christ's faithful love for the Church.",
    little: "If you are only beginning to wonder about marriage, you can still learn what the Church believes.",
    parish: "The parish can help both those preparing for marriage and those already married.",
    ccc: "marriage",
  },
  {
    part: "Preparation",
    title: "Speak with the parish early",
    body: "Contact the parish before you set every detail of a wedding. The priest or deacon will explain preparation, documents, and the freedom needed for a true yes.",
    you: "We can begin with a conversation, not with a finished plan.",
    why: "The Church prepares couples because marriage is a vocation, not only a day.",
    little: "Bring your questions. If dates are still open, say so.",
    parish: "Many dioceses ask couples to begin preparation several months ahead.",
  },
  {
    part: "Preparation",
    title: "Prepare together",
    body: "Preparation often includes conversations with a priest or deacon, meetings with a married couple, and prayer. The aim is a free, faithful, and fruitful yes.",
    you: "We can learn, pray, and speak honestly with each other.",
    why: "Marriage asks for a mature gift of self. Preparation helps that gift become clear.",
    little: "If a hard question arises, bring it to the priest. He is there to help.",
    parish: "Programs differ from diocese to diocese. Follow your parish.",
    prayer: "come-holy-spirit",
    ccc: "marriage",
  },
  {
    part: "The yes",
    title: "Consent must be free",
    body: "The heart of the sacrament is the consent of the spouses. Each one freely gives and receives the other. Fear, force, or a hidden refusal of marriage itself would wound that yes.",
    you: "I give myself to you, freely and completely.",
    why: "God seals the covenant that the spouses freely make.",
    little: "If you feel pressured, tell the priest privately. The Church protects freedom.",
    parish: "The priest will meet with each person, often separately, to hear that the consent is free.",
  },
  {
    part: "The yes",
    title: "Tell the truth about previous bonds",
    body: "If either person was married before, the parish must know. The Church examines whether a previous bond still exists. This is careful pastoral work, not a punishment.",
    you: "We can tell the truth, and let the Church help.",
    why: "A valid marriage bond is lifelong. The Church protects that truth for the good of the spouses.",
    little: "Bring whatever documents you have. The parish will say what else is needed.",
    parish: "The process takes time. Begin early, and ask questions as they come.",
    ccc: "marriage",
  },
  {
    part: "The celebration",
    title: "Celebrate in the Church",
    body: "Catholic marriage is a public liturgy, usually in the parish church. Catholics are encouraged to celebrate marriage within Mass. The priest or deacon assists at the exchange of consent.",
    you: "We come before God and the Church to give our yes.",
    why: "Marriage is a liturgical act of the Church, not only a family gathering.",
    little: "Modest festivity is good. The liturgy remains the center.",
    parish: "If one spouse is not Catholic, the parish will explain the form of the celebration.",
    ccc: "marriage",
  },
  {
    part: "The celebration",
    title: "Exchange the vows",
    body: "The spouses declare their consent before God and the Church. Rings are often blessed and exchanged as a sign of fidelity. The nuptial blessing asks God to strengthen the couple.",
    you: "I take you as my husband. I take you as my wife.",
    why: "The vows are the sacrament happening. The words give the whole of life.",
    little: "Practice the words beforehand if that helps. A sincere yes is what matters.",
    parish: "The wording follows the Church's rite. The priest or deacon will guide you.",
  },
  {
    part: "Afterward",
    title: "Live the domestic church",
    body: "Marriage continues after the wedding. The home becomes a small church: prayer, forgiveness, hospitality, and care for children if God gives them. Sunday Mass remains the center.",
    you: "Lord, stay with us in our home.",
    why: "The grace of the sacrament is meant for ordinary days, not only for the day of the vows.",
    little: "A short prayer together, even once a day, can keep the covenant near.",
    parish: "The parish remains a home for married couples, in joy and in difficulty.",
    prayer: "our-father",
    ccc: "marriage",
  },
];

const SCRIPTURE_QUESTIONS = [
  { title: "Where should a beginner start?", body: "Start with the Gospel. Then let the Sunday readings lead you. The Church already gives a path through Scripture at Mass." },
  { title: "Do I need a special Bible?", body: "A Catholic Bible includes the books the Church receives as Scripture. Your parish or a Catholic bookstore can help you choose one. The daily readings are also available from the USCCB." },
  { title: "How long should I read?", body: "A short passage, read slowly, is enough. Ten quiet minutes can be a real beginning." },
  { title: "What if I do not understand?", body: "Write down the question. Ask a catechist, a priest, or a trusted Catholic friend. The Church reads Scripture together, not alone." },
  { title: "Is Scripture read differently from a novel?", body: "Yes. Catholics read Scripture as God's word, in the Church, with Tradition and the teaching of the Church as guides." },
];

const SCRIPTURE_STEPS = [
  {
    part: "Beginning",
    title: "Ask the Holy Spirit for light",
    body: "Before you read, pause and pray. Scripture is God's word. The Spirit who inspired it also helps the heart receive it.",
    you: "Come, Holy Spirit. Open my heart to your word.",
    why: "Reading Scripture is prayer, not only study.",
    little: "A short prayer is enough. Then open the page.",
    parish: "Some parishes offer Bible study. Ask if you want company on the path.",
    prayer: "come-holy-spirit",
    ccc: "scripture",
  },
  {
    part: "The path",
    title: "Begin with the Gospel",
    body: "The four Gospels tell the life, death, and Resurrection of Jesus. A beginner can start with the Gospel of Mark or Luke, a short section at a time.",
    you: "I can meet Jesus in the Gospel.",
    why: "The Gospels are the heart of the Scriptures. At Mass, the Church stands to hear them.",
    little: "Read one scene, not a whole book, at first.",
    parish: "The Sunday Gospel is a good weekly companion.",
    ccc: "jesus",
  },
  {
    part: "The path",
    title: "Read slowly",
    body: "Read the passage once for the story. Read it again more slowly. Notice who is there, what Jesus does, and what word stays with you.",
    you: "I can give this passage my attention.",
    why: "God speaks through the words. Slow reading helps the heart listen.",
    little: "If a name or custom is unclear, keep reading. You can look it up later.",
    parish: "At Mass, the readings are proclaimed slowly for this reason.",
    ccc: "scripture",
  },
  {
    part: "The path",
    title: "Ask what God is saying",
    body: "After reading, ask: What does this show me about God? What does it ask of me? Is there a word I should remember today?",
    you: "Lord, what are you saying to me?",
    why: "Scripture is meant to be received, not only analyzed.",
    little: "One honest sentence in a journal is enough.",
    parish: "The homily at Mass is a help for hearing the readings in the Church.",
  },
  {
    part: "The path",
    title: "Pray from the passage",
    body: "Turn the reading into prayer. Thank God, ask for help, or simply sit with a phrase. The Our Father can close this time.",
    you: "Your word, Lord, is a lamp for my steps.",
    why: "The Church reads Scripture so that prayer and life may answer God's voice.",
    little: "If no words come, repeat the phrase that stayed with you.",
    parish: "Some people keep the Sunday Gospel nearby through the week.",
    prayer: "our-father",
    ccc: "prayer",
  },
  {
    part: "The path",
    title: "Rest in silence",
    body: "After prayer, keep a short silence. Let the word sink in. Contemplation is a quiet staying with God.",
    you: "I can be still with you, Lord.",
    why: "Silence gives the word room to bear fruit.",
    little: "One or two minutes of silence is a real ending.",
    parish: "At Mass, a brief silence after the readings is a gift when it is kept.",
  },
  {
    part: "The path",
    title: "Carry one line into the day",
    body: "Choose one phrase and return to it. Scripture is meant to shape ordinary love, patience, and courage.",
    you: "I can live this word today.",
    why: "The word of God is living. It asks to be done, not only heard.",
    little: "Write the phrase on a card, or keep it in your journal.",
    parish: "The dismissal at Mass sends the Church to live what she has heard.",
    ccc: "scripture",
  },
  {
    part: "Afterward",
    title: "Return to the readings at Mass",
    body: "Sunday Mass is the Church's great school of Scripture. Read the readings ahead of time if you can, then hear them proclaimed with the parish.",
    you: "I can listen at Mass as God speaking now.",
    why: "Catholics receive Scripture in the liturgy, where Christ himself speaks to his people.",
    little: "A missalette, a parish bulletin, or the USCCB readings page can help you prepare.",
    parish: "Stand for the Gospel. After the reading, the people answer, Praise to you, Lord Jesus Christ.",
    ccc: "scripture",
  },
];

const CONFESSION_QUESTIONS = [
  { title: "Who can go to Confession?", body: "Confession is for baptized Catholics. If you are preparing for Baptism, your sins are forgiven in Baptism. Confession comes later, after you have been baptized." },
  { title: "What if it has been many years?", body: "You are welcome. Tell the priest how long it has been. He is there to help you, not to shame you. Many people return after a long time." },
  { title: "What if I forget the words?", body: "The priest can lead you. A sincere heart matters more than perfect memory. If you forget a sin, tell him that too." },
  { title: "Can I confess face to face?", body: "Many parishes offer a screen and a face-to-face option. Ask, or choose the way that helps you speak honestly." },
  { title: "What if I am anxious?", body: "Begin with a short prayer. Bring what weighs on you. If you are unsure whether something is a sin, you can ask the priest." },
];

const CONFESSION_EXAM = [
  { title: "Love of God", body: "Have I prayed, kept the Lord's Day as I was able, and treated holy things with reverence?" },
  { title: "Love of neighbor", body: "Have I been patient, honest, and kind with family, friends, and people I find difficult?" },
  { title: "Speech and truth", body: "Have I spoken falsely, gossiped, or used words that wounded someone?" },
  { title: "Purity and dignity", body: "Have I honored my own body and the dignity of others in thoughts, words, and actions?" },
  { title: "Honesty and justice", body: "Have I taken what is not mine, wasted what was entrusted to me, or refused to make things right?" },
  { title: "Mercy and forgiveness", body: "Have I held on to anger, envy, or resentment when I could have asked for grace to forgive?" },
];

const CONFESSION_STEPS = [
  {
    part: "Before you go",
    title: "Begin with prayer",
    body: "Ask the Holy Spirit for light and a humble heart. Confession is a meeting with Christ's mercy, not a test you have to pass alone.",
    you: "Come, Holy Spirit. Help me see clearly and trust God's mercy.",
    why: "Preparation is part of the sacrament. Prayer helps sorrow become honest, not anxious.",
    little: "A few quiet minutes at home or in church is enough.",
    parish: "Some parishes print a simple examination of conscience. Your own prayer can be even shorter.",
    prayer: "come-holy-spirit",
  },
  {
    part: "Before you go",
    title: "Examine your conscience",
    body: "Look back over your thoughts, words, and actions since your last Confession, or over the time that weighs on you. Ask where you have failed to love God and neighbor.",
    you: "Lord, show me what I need to bring to you.",
    why: "An examination is a prayerful looking, not a hunt for forgotten details. The Church asks us to confess mortal sins in kind and number as well as we can, and also encourages confessing everyday sins.",
    little: "If something is unclear, write a short note or simply ask the priest.",
    parish: "The Ten Commandments and the Beatitudes are traditional helps. The questions below are a gentle beginning.",
    exam: true,
    ccc: "commandments",
  },
  {
    part: "Arriving",
    title: "Find the time and the place",
    body: "Most parishes hear Confessions at a set time, often before weekend Masses. You may also call the parish office and ask.",
    you: "I can wait, pray, and take my turn.",
    why: "Arriving a little early gives you time to pray and settle.",
    little: "If there is a line, wait quietly. No one needs to hear your Confession except the priest.",
    parish: "You may find a confessional, a reconciliation room, a screen, or a chair facing the priest. Follow the parish custom, or ask.",
  },
  {
    part: "The sacrament",
    title: "Greeting and the Sign of the Cross",
    body: "The priest welcomes you. Together you make the Sign of the Cross. Then you can begin in simple words.",
    you: "Bless me, Father, for I have sinned. It has been [this long] since my last Confession.",
    why: "The Sign of the Cross places this meeting under the Trinity. Naming the time since your last Confession helps the priest walk with you.",
    little: "If this is your first Confession, or your first in many years, you can say that plainly.",
    parish: "The priest may offer a short blessing or a Scripture verse. Follow his lead.",
    prayer: "sign",
  },
  {
    part: "The sacrament",
    title: "Confess your sins simply",
    body: "Tell the priest your sins in ordinary words. You do not need a speech. When you are finished, you can say that you are sorry.",
    you: "I am sorry for these and all my sins.",
    why: "Confession is honest and complete. If you are unsure what to say, ask the priest for help. The priest is bound to keep your Confession secret.",
    little: "Speak clearly enough to be heard. You do not have to describe every detail unless the priest needs to understand.",
    parish: "If emotion comes, pause. The priest can wait with you.",
  },
  {
    part: "The sacrament",
    title: "Listen, and receive a penance",
    body: "The priest may offer a few words of counsel. Then he gives a penance, often a prayer, a work of mercy, or an act of charity.",
    you: "Listen, and ask if anything is unclear.",
    why: "The penance helps heal what sin has wounded and trains the heart to begin again.",
    little: "If you cannot remember the penance later, choose a sincere prayer and, if needed, ask a priest another time.",
    parish: "A common penance is a few prayers you already know, such as the Our Father.",
    prayer: "our-father",
  },
  {
    part: "The sacrament",
    title: "Pray the Act of Contrition",
    body: "After the penance, pray an Act of Contrition. This prayer tells God you are sorry and that you intend, with his help, to amend your life.",
    you: "O my God, I am heartily sorry...",
    why: "Contrition is sorrow for sin because it offends the God who loves us. The prayer gives that sorrow words.",
    little: "If the words leave you, the priest can pray them with you.",
    parish: "A priest may invite the traditional form or another approved form. A sincere Act of Contrition is enough.",
    prayer: "contrition",
    ccc: "penance",
  },
  {
    part: "The sacrament",
    title: "Receive absolution",
    body: "The priest extends his hand, or both hands, and speaks the words of absolution. This is the moment Christ forgives through the ministry of the Church.",
    you: "Amen.",
    why: "Absolution reconciles you with God and the Church. The priest acts in the person of Christ.",
    little: "Make the Sign of the Cross when the priest blesses you, if that is the custom there.",
    parish: "The wording follows the Church's rite. Your Amen is the response that matters.",
  },
  {
    part: "Afterward",
    title: "Give thanks and do the penance",
    body: "The priest may send you forth in peace. Then do the penance as soon as you can, and return to ordinary prayer and, when the Church asks it, to Holy Communion.",
    you: "Thank you, Father. Go in peace.",
    why: "Thanksgiving keeps the gift from becoming only a duty. The penance is part of your yes to mercy.",
    little: "If you can, stay a moment in church and thank God quietly.",
    parish: "Some people return to the pew. Others leave quietly. Either is fine.",
    prayer: "divine-mercy-chaplet",
  },
];

const RHYTHM = [
  { id: "sign", title: "The Sign of the Cross", when: "Morning and evening", why: "It begins prayer in the name of the Trinity and remembers Baptism.", how: "Touch forehead, chest, left shoulder, then right shoulder as you pray: In the name of the Father, and of the Son, and of the Holy Spirit. Amen.", prayer: "sign" },
  { id: "offering", title: "Morning Offering", when: "At the start of the day", why: "It places ordinary work, joys, and troubles into God's hands.", how: "Pray a short offering of the day, then go into your morning without hurry.", prayer: "morning-offering" },
  { id: "mercy", title: "The Hour of Mercy", when: "Around 3 p.m.", why: "Many Catholics pause then to remember Christ's Passion and Divine Mercy.", how: "If you can, stop for one quiet minute. You may also pray the Divine Mercy Chaplet.", prayer: "divine-mercy-chaplet" },
  { id: "examen", title: "Evening examen", when: "Before sleep", why: "It looks back on the day with gratitude and honesty.", how: "Thank God, notice where you loved well, ask pardon, and rest.", prayer: "evening-prayer" },
];

const PRAYER_GROUPS = [
  { id: "fundamental", title: "Fundamental prayers", detail: "The prayers many Catholics learn first: the Sign of the Cross, Our Father, Hail Mary, Glory Be, and Apostles' Creed." },
  { id: "mary", title: "Prayers to Our Lady", detail: "The Rosary, Hail Holy Queen, the Memorare, and the Angelus." },
  { id: "daily", title: "Daily prayers", detail: "Grace at meals, the Guardian Angel, Morning Offering, Evening Prayer, and the Act of Contrition." },
  { id: "after-mass", title: "Prayer after Mass", detail: "Anima Christi, a prayer of thanksgiving after receiving or attending Mass." },
  { id: "spirit", title: "Holy Spirit", detail: "Come, Holy Spirit, and the prayer that follows it." },
  { id: "saints", title: "Angels and saints", detail: "Prayers asking St. Joseph and St. Michael to pray and protect." },
  { id: "mercy", title: "Divine Mercy", detail: "The Divine Mercy Chaplet, often prayed at the Hour of Mercy." },
  { id: "mass", title: "Also at Mass", detail: "The Nicene Creed and the Confiteor, which you will often hear at Sunday Mass." },
];

const PRAYERS = [
  {
    id: "sign",
    group: "fundamental",
    title: "Sign of the Cross",
    when: "To begin and end prayer, and when you enter church",
    why: "It places the whole prayer under the Father, the Son, and the Holy Spirit, and it remembers Baptism.",
    how: "Touch your forehead, then your chest, then your left shoulder, then your right shoulder, as you say the words slowly.",
    text: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    ccc: "sacramentals",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "our-father",
    group: "fundamental",
    title: "Our Father",
    when: "Daily prayer, and together at Mass",
    why: "Jesus taught this prayer to his disciples. It is the prayer of the children of God.",
    how: "Pray it slowly. At Mass, join in when you can. If you are still learning the words, follow quietly.",
    text: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come, thy will be done, on earth as it is in heaven. Give us this day our daily bread and forgive us our trespasses, as we forgive those who trespass against us and lead us not into temptation, but deliver us from evil. Amen.",
    ccc: "our-father",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "hail-mary",
    group: "fundamental",
    title: "Hail Mary",
    when: "Daily prayer, the Rosary, and asking Mary's intercession",
    why: "Most of this prayer comes from the Gospel. Catholics ask Mary to pray with them and for them.",
    how: "Honor Mary as Mother of God. This prayer asks her to pray; it does not replace prayer to God.",
    text: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women and blessed is the fruit of thy womb, Jesus. Holy Mary, mother of God, pray for us sinners now and at the hour of our death. Amen.",
    ccc: "mary",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "glory-be",
    group: "fundamental",
    title: "Glory Be",
    when: "After psalms, at the end of a decade of the Rosary, and in daily prayer",
    why: "It is a short act of praise to the Holy Trinity.",
    how: "Pray it as a simple offering of glory: Father, Son, and Holy Spirit, now and forever.",
    text: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
    ccc: "prayer",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "apostles-creed",
    group: "fundamental",
    title: "Apostles' Creed",
    when: "The Rosary, personal prayer, and sometimes at Mass",
    why: "It is a short profession of the faith handed down from the apostles: Trinity, Christ, Church, and the life to come.",
    how: "Pray it as a statement of trust. You do not have to feel every line fully yet; the Church lends you her faith while yours grows.",
    text: "I believe in God, the Father almighty, creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell; the third day he rose again from the dead; he ascended into heaven and is seated at the right hand of the Father; from thence he shall come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    ccc: "jesus",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "rosary",
    group: "mary",
    title: "The Rosary",
    when: "A devotion to Mary that meditates on the life of Christ",
    why: "The Rosary uses the fundamental prayers while the mind dwells on mysteries in the lives of Jesus and Mary.",
    how: "Begin with the Sign of the Cross and the Apostles' Creed. On the next beads pray an Our Father, three Hail Marys, and a Glory Be. For each decade, announce the mystery, pray an Our Father, ten Hail Marys, and a Glory Be. After five decades, pray the Hail Holy Queen. Beads help you keep count; you can also use your fingers.",
    text: "The Rosary consists of fifteen decades. Each decade focuses upon a particular mystery in the life of Christ and his Blessed Mother. It is customary to say five decades at a time, while meditating upon one set of mysteries.\n\nJoyful Mysteries\n1. The Annunciation\n2. The Visitation\n3. The Birth of our Lord\n4. The Presentation of our Lord\n5. The Finding of our Lord in the Temple\n\nSorrowful Mysteries\n1. The Agony in the Garden\n2. The Scourging at the Pillar\n3. The Crowning with Thorns\n4. The Carrying of the Cross\n5. The Crucifixion and Death of our Lord\n\nGlorious Mysteries\n1. The Resurrection\n2. The Ascension\n3. The Descent of the Holy Spirit\n4. The Assumption of our Blessed Mother into Heaven\n5. The Coronation of Mary as Queen of Heaven and Earth",
    parish: "Many parishes also pray the Luminous Mysteries, often on Thursdays: the Baptism of the Lord, the Wedding at Cana, the Proclamation of the Kingdom, the Transfiguration, and the Institution of the Eucharist.",
    ccc: "mary",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "hail-holy-queen",
    group: "mary",
    title: "Hail Holy Queen",
    when: "At the end of the Rosary, and in Marian prayer",
    why: "This ancient prayer turns to Mary as mother of mercy and asks her to lead us to Jesus.",
    how: "Pray it as a plea for help in this life, looking toward Christ, the blessed fruit of her womb.",
    text: "Hail, Holy Queen, Mother of mercy, hail, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this vale of tears. Turn then, most gracious advocate, thine eyes of mercy towards us and after this, our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.",
    ccc: "mary",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "memorare",
    group: "mary",
    title: "Memorare",
    when: "When asking Mary's help with confidence",
    why: "The Memorare is a trusting plea that Mary will hear those who come to her.",
    how: "Pray it slowly when you need help. You are asking a mother to intercede, and leaving the answer to God.",
    text: "Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession was left unaided. Inspired with this confidence, we turn to thee, O Virgin of virgins, our Mother. To thee we come, before thee we stand, sinful and sorrowful. O Mother of the Word Incarnate, do not despise our petitions, but in thy mercy hear and answer us. Amen.",
    ccc: "mary",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "angelus",
    group: "mary",
    title: "The Angelus",
    when: "Often at morning, noon, and evening, especially outside Eastertide",
    why: "The Angelus remembers the Incarnation: the Word became flesh and dwelt among us.",
    how: "Pray the versicles and responses, with a Hail Mary after each of the first three. End with the collect. In Eastertide many people pray the Regina Caeli instead.",
    text: "V. The angel of the Lord declared unto Mary.\nR. And she conceived of the Holy Spirit.\nHail Mary . . .\n\nV. Behold the handmaid of the Lord.\nR. Be it done unto me according to thy word.\nHail Mary …\n\nV. And the Word was made flesh.\nR. And dwelt among us.\nHail Mary …\n\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.\n\nLet us pray: Pour forth, we beseech thee, O Lord, thy grace into our hearts; that, we to whom the incarnation of Christ, thy Son, was made known by the message of an angel, may by his passion and cross, be brought to the glory of his resurrection, through the same Christ our Lord. Amen.",
    ccc: "mary",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "grace",
    group: "daily",
    title: "Prayer Before Meals",
    when: "Before eating",
    why: "Grace thanks God for food and asks him to bless what you are about to receive.",
    how: "Pause, make the Sign of the Cross if you wish, and pray. A simple thank-you is also prayer.",
    text: "Bless us O Lord, and these thy gifts, which we are about to receive, from thy bounty, through Christ, our Lord. Amen.",
    ccc: "prayer",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "guardian-angel",
    group: "daily",
    title: "Prayer to Our Guardian Angel",
    when: "Morning, evening, or whenever you want to remember God's care",
    why: "The Church teaches that God gives each person a guardian angel to protect and guide.",
    how: "Pray it simply, especially with children, or whenever you feel alone or unsure.",
    text: "Angel of God, my guardian dear, to whom God's love commits me here, ever this day be at my side to light and guard, to rule and guide. Amen.",
    ccc: "saints",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "morning-offering",
    group: "daily",
    title: "Morning Offering",
    when: "At the start of the day",
    why: "It places the day's prayers, works, joys, and sufferings into Christ's hands.",
    how: "Pray it in the morning, then go into the day without hurry. If the full form is too much at first, offer the day in your own words.",
    text: "O Jesus, through the Immaculate Heart of Mary, I offer you my prayers, works, joys, and sufferings of this day in union with the holy sacrifice of the Mass throughout the world. I offer them for all the intentions of your sacred heart: the salvation of souls, reparation for sin, the reunion of all Christians. I offer them for the intentions of our bishops and of all the apostles of prayer, and in particular for those recommended by our Holy Father this month.",
    ccc: "prayer",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "evening-prayer",
    group: "daily",
    title: "Evening prayer",
    when: "At the end of the day",
    why: "Evening prayer thanks God for the day's graces and asks protection through the night.",
    how: "After this prayer, many people make a brief examination of conscience and then pray an Act of Contrition.",
    text: "O my God, at the end of this day I thank you most heartily for all the graces I have received from you. I am sorry that I have not made a better use of them. I am sorry for all the sins I have committed against you. Forgive me, O my God, and graciously protect me this night. Blessed Virgin Mary, my dear heavenly mother, take me under your protection. St. Joseph, my dear guardian angel, and all you saints of God, pray for me. Sweet Jesus, have pity on all poor sinners, and save them from hell. Have mercy on the suffering souls in purgatory.",
    ccc: "prayer",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "contrition",
    group: "daily",
    title: "Act of Contrition",
    when: "In the sacrament of Penance, and after evening prayer",
    why: "This prayer tells God you are sorry, not only because sin has consequences, but because it wounds love.",
    how: "Pray it honestly. If you forget the words in Confession, the priest can lead you through it.",
    text: "O my God, I am heartily sorry for having offended thee and I detest all my sins, because I dread the loss of heaven and the pains of hell, but most of all because they offend thee, my God, who are all good and deserving of all my love. I firmly resolve, with the help of thy grace, to confess my sins, to do penance, and to amend my life.",
    parish: "Priests may invite a slightly different approved form. Any sincere Act of Contrition is enough; the priest can help if the words leave you.",
    ccc: "penance",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "anima-christi",
    group: "after-mass",
    title: "Anima Christi",
    when: "After Mass, or after receiving Holy Communion",
    why: "This prayer asks Christ to make us holy, hide us in his wounds, and keep us close to him.",
    how: "Stay a few moments after Mass if you can, and pray it slowly. If you are not yet receiving Communion, you can still pray it as a desire for Christ.",
    text: "Soul of Christ, make me holy. Body of Christ, save me. Blood of Christ, fill me with love. Water from Christ's side, wash me. Passion of Christ, strengthen me. Good Jesus, hear me. Within your wounds, hide me. Never let me be parted from you. From the evil enemy, protect me. At the hour of my death, call me, and tell me to come to you that with your saints I may praise you through all eternity. Amen.",
    ccc: "eucharist",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "come-holy-spirit",
    group: "spirit",
    title: "Come, Holy Spirit",
    when: "When asking the Holy Spirit's help, including before study or prayer",
    why: "Catholics ask the Holy Spirit to fill the heart, kindle love, and renew the face of the earth.",
    how: "Pray the invocation, then the collect that follows. You can use it before reading Scripture or beginning OCIA study.",
    text: "Come, O Holy Spirit, fill the hearts of your faithful and enkindle in them the fire of your love. Send forth your Spirit, and they shall be created. And you shall renew the face of the earth.\n\nLet us pray\nO God, who has taught the hearts of the faithful by the light of the Holy Spirit, grant that by the gift of the same Spirit we may be always truly wise and ever rejoice in his consolation, through Christ our Lord. Amen.",
    ccc: "prayer",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "st-joseph",
    group: "saints",
    title: "Prayer to Saint Joseph",
    when: "When asking St. Joseph's protection for the Church and for daily work",
    why: "St. Joseph is foster father of Jesus and patron of the universal Church.",
    how: "Ask him to protect the Holy Father, the clergy, and those who labor for souls. Worship remains given to God.",
    text: "O glorious Saint Joseph, you were chosen by God to be the foster father of Jesus, the most pure spouse of Mary, ever virgin, and the head of the Holy Family. You have been chosen by Christ's vicar as the heavenly patron and protector of the Church founded by Christ.\n\nProtect the Holy Father, our sovereign pontiff, and all bishops and priests united with him. Be the protector of all who labor for souls amid the trials and tribulations of this life, and grant that all peoples of the world may follow Christ and the Church he founded.",
    ccc: "saints",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "st-michael",
    group: "saints",
    title: "Prayer to Saint Michael the Archangel",
    when: "When asking protection, and after some Masses or prayers",
    why: "Catholics ask St. Michael to defend them against evil, while worship remains given to God alone.",
    how: "Pray it as a request for protection. You are asking an angel to fight for you under God's power.",
    text: "St. Michael the Archangel, defend us in battle; be our defense against the wickedness and snares of the devil. May God rebuke him, we humbly pray, and do thou, O prince of the heavenly host, by the power of God, thrust into hell Satan and all the other evil spirits who prowl about the world seeking the ruin of souls. Amen.",
    ccc: "saints",
    official: "https://www.catholic.com/tract/common-catholic-prayers",
  },
  {
    id: "divine-mercy-chaplet",
    group: "mercy",
    title: "Divine Mercy Chaplet",
    when: "Often around 3 p.m., the Hour of Mercy, and on Divine Mercy Sunday",
    why: "This chaplet asks the Father for mercy through the Passion of Jesus. It is prayed on ordinary rosary beads.",
    how: "Make the Sign of the Cross. You may pray the optional opening prayers. Then pray the Our Father, Hail Mary, and Apostles' Creed. For each of the five decades, pray the Eternal Father prayer on the large bead and For the sake of His sorrowful Passion on the ten small beads. Finish by praying Holy God three times. The closing prayer is optional.",
    text: "Optional opening prayers\nYou expired, Jesus, but the source of life gushed forth for souls, and the ocean of mercy opened up for the whole world. O Fount of Life, unfathomable Divine Mercy, envelop the whole world and empty Yourself out upon us.\nRepeat three times.\nO Blood and Water, which gushed forth from the Heart of Jesus as a fountain of Mercy for us, I trust in You!\n\nThen pray the Our Father, the Hail Mary, and the Apostles' Creed.\n\nFor each of the five decades\nOn each Our Father bead:\nEternal Father, I offer You the Body and Blood, Soul and Divinity of Your dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.\nOn each of the ten Hail Mary beads:\nFor the sake of His sorrowful Passion, have mercy on us and on the whole world.\n\nConcluding prayer, repeated three times\nHoly God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.\n\nOptional closing prayer\nEternal God, in whom mercy is endless and the treasury of compassion inexhaustible, look kindly upon us and increase Your mercy in us, that in difficult moments we might not despair nor become despondent, but with great confidence submit ourselves to Your holy will, which is Love and Mercy itself. Amen.",
    ccc: "prayer",
    official: "https://www.usccb.org/prayers/chaplet-divine-mercy",
  },
  {
    id: "nicene-creed",
    group: "mass",
    title: "The Nicene Creed",
    when: "Usually at Sunday Mass, after the homily",
    why: "The Church stands to profess the faith together. At the words about the Incarnation, a profound bow is made.",
    how: "Stand with the assembly. Bow at the words about Christ becoming man, then stand upright again. If you are still learning, listen and let the words become familiar.",
    text: "I believe in one God,\nthe Father Almighty,\nMaker of heaven and earth,\nand of all things visible and invisible.\n\nAnd in one Lord Jesus Christ,\nthe only-begotten Son of God,\nborn of the Father before all ages;\nGod of God, Light of Light,\ntrue God of true God;\nbegotten, not made;\nconsubstantial with the Father;\nby whom all things were made.\nWho for us men, and for our salvation,\ncame down from heaven,\nand was incarnate by the Holy Ghost\nof the Virgin Mary, and was made man.\n\nHe was crucified also for us,\nsuffered under Pontius Pilate,\nand was buried.\nAnd the third day he rose again,\naccording to the Scriptures,\nand ascended into heaven.\nHe sitteth at the right hand of the Father;\nand he shall come again with glory\nto judge the living and the dead;\nand his kingdom shall have no end.\n\nAnd in the Holy Ghost,\nthe Lord and Giver of life,\nwho proceedeth from the Father and the Son,\nwho with the Father and the Son\ntogether is worshipped and glorified,\nwho spoke by the prophets.\nAnd one holy, catholic, and apostolic Church.\nI confess one baptism for the remission of sins.\nAnd I look for the resurrection of the dead,\nand the life of the world to come.\nAmen.",
    parish: "At Sunday Mass in the United States, the current English translation may sound a little different from this traditional form. Follow the missalette, the screen, or the people around you.",
    ccc: "jesus",
    official: "https://www.usccb.org/prayers/nicene-creed",
  },
  {
    id: "confiteor",
    group: "mass",
    title: "The Confiteor (\"I Confess\")",
    when: "Often at the beginning of Mass, in the Penitential Act",
    why: "The Church begins worship by asking God's mercy. Many people strike their breast lightly at the words of personal fault.",
    how: "A light tap on the chest is a sign of sorrow, not a performance. Some Masses use a shorter penitential form; watch the priest and the people.",
    text: "I confess to almighty God,\nto blessed Mary ever Virgin,\nto blessed Michael the Archangel,\nto blessed John the Baptist,\nto the holy apostles Peter and Paul,\nand to all the saints,\nthat I have sinned exceedingly\nin thought, word, and deed,\nthrough my fault, through my fault,\nthrough my most grievous fault.\nTherefore I beseech blessed Mary ever Virgin,\nblessed Michael the Archangel,\nblessed John the Baptist,\nthe holy apostles Peter and Paul,\nand all the saints,\nto pray for me to the Lord our God.",
    parish: "The Confiteor at Mass in the United States often uses the current Roman Missal wording, which begins by confessing to almighty God and to the brothers and sisters gathered. Follow the parish text if it differs from this traditional form.",
    ccc: "liturgy",
    official: "https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass",
  },
];

const TERMS = [
  { id: "narthex", word: "Narthex", say: "NAR-theks", meaning: "The entry area of a church, often where holy water is found.", where: "You meet it before you enter the main body of the church." },
  { id: "nave", word: "Nave", say: "NAYV", meaning: "The main seating area where the people gather.", where: "This is where you will likely sit for Mass." },
  { id: "ambo", word: "Ambo", say: "AM-boh", meaning: "The lectern or pulpit from which the Scriptures are proclaimed.", where: "Watch for it during the readings and the Gospel.", ccc: "scripture" },
  { id: "tabernacle", word: "Tabernacle", say: "TAB-er-nak-uhl", meaning: "The secure place where the Blessed Sacrament is reserved.", where: "Look for it near the sanctuary and the red lamp.", ccc: "eucharist" },
  { id: "ciborium", word: "Ciborium", say: "sih-BOR-ee-um", meaning: "A vessel used to hold consecrated Hosts.", where: "You may see it at Communion or near the tabernacle." },
  { id: "monstrance", word: "Monstrance", say: "MON-struns", meaning: "A vessel used to display the Blessed Sacrament for adoration.", where: "You will see it during Eucharistic adoration, not usually at ordinary Sunday Mass." },
  { id: "ocia", word: "OCIA", say: "oh-SEE-uh", meaning: "The Order of Christian Initiation of Adults, the Church's path for those preparing to enter full communion.", where: "Parish classes, sponsors, and the rites of initiation belong here.", ccc: "initiation-journey" },
  { id: "catechumen", word: "Catechumen", say: "kat-uh-KYOO-men", meaning: "A person preparing for Baptism in the Catholic Church.", where: "This word is often used during the OCIA journey.", ccc: "initiation-journey" },
  { id: "candidate", word: "Candidate", say: "KAN-di-dayt", meaning: "A baptized person preparing to be received into full communion with the Catholic Church.", where: "Many adult converts who were baptized elsewhere walk this path.", ccc: "initiation-journey" },
  { id: "mystagogy", word: "Mystagogy", say: "MIS-tuh-goh-jee", meaning: "The season after initiation when new Catholics continue to unfold the mysteries they have received.", where: "It follows the Easter sacraments.", ccc: "initiation-journey" },
  { id: "confession", word: "Confession", say: "kun-FESH-un", meaning: "The sacrament in which a baptized Catholic confesses sins to a priest and receives absolution. It is also called Penance or Reconciliation.", where: "You will meet it in a confessional or reconciliation room, often before Mass.", ccc: "penance" },
  { id: "absolution", word: "Absolution", say: "ab-suh-LOO-shun", meaning: "The words and blessing by which the priest, acting in the person of Christ, forgives sins in Confession.", where: "This comes near the end of the sacrament, and the person answers Amen.", ccc: "penance" },
  { id: "host", word: "Host", say: "HOHST", meaning: "The consecrated bread that is the Body of Christ.", where: "You will see the Host at the altar and receive it at Holy Communion.", ccc: "eucharist" },
  { id: "holy-communion", word: "Holy Communion", say: "HOH-lee kuh-MYOON-yun", meaning: "The reception of the Body and Blood of Christ at Mass. The word Communion also names the unity of the Church.", where: "This happens after the Our Father and the Lamb of God.", ccc: "eucharist" },
  { id: "chrism", word: "Chrism", say: "KRIZ-uhm", meaning: "Sacred oil consecrated by the bishop. It is used at Baptism, Confirmation, and Holy Orders.", where: "You may smell its fragrance at Confirmation, when the forehead is anointed.", ccc: "confirmation" },
  { id: "sponsor", word: "Sponsor", say: "SPON-ser", meaning: "A practicing Catholic who walks with a person preparing for Baptism, Confirmation, or reception into the Church. A godparent is a kind of sponsor at Baptism.", where: "The sponsor stands with you at the font or at Confirmation.", ccc: "initiation-journey" },
  { id: "easter-vigil", word: "Easter Vigil", say: "EE-ster VIJ-il", meaning: "The night liturgy of Holy Saturday, when the Church celebrates the Resurrection. It is the usual night for adult Baptism, Confirmation, and first Holy Communion.", where: "It begins after nightfall on Holy Saturday.", ccc: "initiation-journey" },
  { id: "paschal-candle", word: "Paschal candle", say: "PASS-kul KAN-dul", meaning: "The large Easter candle, a sign of Christ risen, the light of the world. It is also called the Easter candle.", where: "It is lit at the Easter Vigil and stands near the ambo or the altar through Easter Time.", ccc: "liturgy" },
  { id: "elect", word: "Elect", say: "ih-LEKT", meaning: "Catechumens chosen for the sacraments of initiation at the coming Easter Vigil, usually after the Rite of Election.", where: "You may hear this word during Lent in OCIA.", ccc: "initiation-journey" },
  { id: "full-communion", word: "Full communion", say: "FUL kuh-MYOON-yun", meaning: "The full belonging of a baptized Christian to the Catholic Church, in faith, sacraments, and pastoral life.", where: "Candidates profess the faith and are received into full communion.", ccc: "initiation-journey" },
  { id: "anointing", word: "Anointing of the Sick", say: "uh-NOYN-ting", meaning: "The sacrament in which a priest anoints a seriously ill or frail person with holy oil and prays for healing, strength, and peace.", where: "It may be celebrated at home, in a hospital, or in church.", ccc: "anointing" },
  { id: "viaticum", word: "Viaticum", say: "vy-AT-ih-kum", meaning: "Holy Communion given to a person near death, as food for the passage from this life to eternal life.", where: "It is the last sacrament of the earthly journey.", ccc: "anointing" },
  { id: "decade", word: "Decade", say: "DEK-ayd", meaning: "One set of Rosary prayers: an Our Father, ten Hail Marys, and a Glory Be, while meditating on a mystery.", where: "A full Rosary is five decades.", ccc: "mary" },
  { id: "triduum", word: "Triduum", say: "TRID-oo-um", meaning: "The three holy days from the evening of Holy Thursday to the evening of Easter Sunday: the Lord's Supper, the Passion, and the Resurrection.", where: "These are the summit of the Church's year.", ccc: "liturgy" },
  { id: "adoration", word: "Adoration", say: "ad-uh-RAY-shun", meaning: "Prayer before Jesus Christ present in the Blessed Sacrament, in the tabernacle or exposed in a monstrance.", where: "You may make a visit in church or in an adoration chapel.", ccc: "eucharist" },
  { id: "stations", word: "Stations of the Cross", say: "STAY-shuns", meaning: "A devotion that follows Jesus from his condemnation to his burial, usually in fourteen stations.", where: "Many parishes pray the Stations on Fridays in Lent.", ccc: "jesus" },
  { id: "matrimony", word: "Matrimony", say: "MAT-ruh-moh-nee", meaning: "The sacrament of marriage, a lifelong covenant between a man and a woman. The spouses themselves are the ministers of the sacrament.", where: "Catholics are encouraged to celebrate marriage in the parish church.", ccc: "marriage" },
  { id: "genuflect", word: "Genuflect", say: "JEN-yuh-flekt", meaning: "To bend the right knee toward the tabernacle as a sign of reverence for Christ present in the Blessed Sacrament.", where: "Many people genuflect when they enter or leave the pew.", ccc: "eucharist" },
  { id: "missalette", word: "Missalette", say: "MIZ-uh-let", meaning: "A small booklet with the Mass prayers and the readings for a season or a period of weeks.", where: "You may find one in the pew, or a parish may use a screen instead." },
  { id: "lector", word: "Lector", say: "LEK-ter", meaning: "A reader who proclaims the Scripture readings at Mass, other than the Gospel.", where: "The lector usually reads from the ambo." },
  { id: "gloria", word: "Gloria", say: "GLOR-ee-uh", meaning: "A hymn of praise to God, often sung or said on Sundays outside Advent and Lent.", where: "It comes near the beginning of Mass, after the penitential act.", ccc: "liturgy" },
  { id: "sacristy", word: "Sacristy", say: "SAK-rih-stee", meaning: "The room where vestments and sacred vessels are kept and where the priest prepares for Mass.", where: "You may see a door near the sanctuary leading to it." },
  { id: "kneeler", word: "Kneeler", say: "NEE-ler", meaning: "A padded step attached to a pew, used for kneeling.", where: "Not every church has kneelers. You may kneel, sit, or stand as you are able." },
  { id: "holy-water", word: "Holy water", say: "HOH-lee WAH-ter", meaning: "Water blessed by the Church. Many people use it to make the Sign of the Cross when they enter.", where: "Look for a small font or basin near the entrance.", ccc: "sacramentals" },
  { id: "sanctuary-lamp", word: "Sanctuary lamp", say: "SANK-choo-air-ee lamp", meaning: "The red lamp that burns near the tabernacle as a sign that the Blessed Sacrament is reserved.", where: "If you cannot see the tabernacle at first, look for the red lamp.", ccc: "eucharist" },
  { id: "confessional", word: "Confessional", say: "kun-FESH-uh-nul", meaning: "The place where Confession is celebrated. It may be a small room, a screen, or a reconciliation room.", where: "Many parishes hear Confessions before Mass or at a set time during the week.", ccc: "penance" },
  { id: "lamb-of-god", word: "Lamb of God", say: "LAM of GOD", meaning: "A title for Jesus, and the prayer the Church prays before Holy Communion.", where: "You will hear it after the Sign of Peace, as the Host is broken.", ccc: "eucharist" },
];

const OCIA_PERIODS = [
  {
    id: "inquiry",
    title: "Inquiry",
    official: "Period of Evangelization and Precatechumenate",
    rite: "May lead to the Rite of Entrance",
    detail: "A time of first encounter with Christ and the Church. Questions are welcome. No one is rushed.",
    catechumen: "You may still be an inquirer, listening and praying before any public rite.",
    candidate: "If you are already baptized, this is still a time to hear the Gospel again and ask what full communion would mean.",
  },
  {
    id: "catechumenate",
    title: "Catechumenate",
    official: "Period of the Catechumenate",
    rite: "Begins with the Rite of Entrance for catechumens",
    detail: "A longer formation in Scripture, doctrine, moral life, prayer, and parish life. It lasts as long as conversion needs.",
    catechumen: "Catechumens are joined to the Church in a special way while preparing for Baptism.",
    candidate: "Candidates are already baptized. Formation helps them prepare for reception into full communion.",
  },
  {
    id: "purification",
    title: "Purification and Enlightenment",
    official: "Period of Purification and Enlightenment",
    rite: "Usually Lent, after the Rite of Election or the Call to Continuing Conversion",
    detail: "Lent is chiefly a time of prayer, conversion, and spiritual preparation. The Creed and the Our Father are often handed on in this season, as the elect and candidates get ready for the sacraments.",
    catechumen: "The elect prepare for Baptism, Confirmation, and the Eucharist, often through the scrutinies.",
    candidate: "Candidates prepare for a profession of faith, Confirmation, and the Eucharist, and for Penance if they have not yet celebrated it as Catholics.",
  },
  {
    id: "initiation",
    title: "Sacraments of Initiation",
    official: "Celebration of the Sacraments of Initiation",
    rite: "Often the Easter Vigil, or another suitable day for candidates",
    detail: "The Church celebrates Baptism for the unbaptized, then Confirmation and the Eucharist.",
    catechumen: "At the Vigil, catechumens are baptized, confirmed, and receive Holy Communion.",
    candidate: "Baptized candidates profess the Catholic faith and usually receive Confirmation and the Eucharist, keeping the Baptism they already received.",
  },
  {
    id: "mystagogy",
    title: "Mystagogy",
    official: "Period of Mystagogy",
    rite: "From the Vigil at least until Pentecost",
    detail: "The newly initiated unfold what they have received: Scripture, sacraments, and a life of mission in the parish.",
    catechumen: "Neophytes continue learning how to live as Catholics after the sacraments.",
    candidate: "Those received into full communion also need this season of deepening, even though they were already baptized.",
  },
];

const TOPIC_OCIA = {
  "four-pillars": ["inquiry", "catechumenate", "purification", "initiation", "mystagogy"],
  "initiation-journey": ["inquiry", "catechumenate", "purification", "initiation", "mystagogy"],
  "god-faith": ["inquiry", "catechumenate"],
  scripture: ["inquiry", "catechumenate", "mystagogy"],
  jesus: ["inquiry", "catechumenate", "purification"],
  church: ["catechumenate", "mystagogy"],
  mary: ["catechumenate"],
  saints: ["catechumenate", "mystagogy"],
  liturgy: ["catechumenate", "mystagogy"],
  baptism: ["catechumenate", "purification", "initiation"],
  confirmation: ["purification", "initiation"],
  eucharist: ["purification", "initiation", "mystagogy"],
  penance: ["purification", "initiation", "mystagogy"],
  anointing: ["mystagogy"],
  marriage: ["catechumenate", "mystagogy"],
  sacramentals: ["inquiry", "catechumenate"],
  sunday: ["catechumenate", "mystagogy"],
  commandments: ["catechumenate", "purification", "mystagogy"],
  prayer: ["inquiry", "catechumenate", "purification", "mystagogy"],
  "our-father": ["catechumenate", "purification", "mystagogy"],
};

const CATECHISM_PILLARS = [
  { id: "faith", title: "The Profession of Faith", short: "Faith", detail: "What the Church believes: the Creed, God, Christ, and the Church.", range: "CCC 26–1065" },
  { id: "sacraments", title: "The Celebration of the Christian Mystery", short: "Sacraments", detail: "What the Church celebrates: the liturgy and the seven sacraments.", range: "CCC 1066–1690" },
  { id: "life", title: "Life in Christ", short: "Life", detail: "How the Church lives: dignity, grace, and the Ten Commandments.", range: "CCC 1691–2557" },
  { id: "prayer", title: "Christian Prayer", short: "Prayer", detail: "How the Church prays, including the Our Father.", range: "CCC 2558–2865" },
];

const CATECHISM_TOPICS = [
  {
    id: "four-pillars",
    pillar: "intro",
    title: "How the Catechism is arranged",
    cite: "CCC 13–17",
    keywords: "catechism pillars creed sacraments commandments our father structure",
    summary: "The Catechism of the Catholic Church teaches the faith in four great movements: what the Church believes, what she celebrates, how she lives, and how she prays.",
    beginner: "You do not have to read it from cover to cover. Start with the question you actually have, then follow the paragraph numbers when you want the Church's own wording.",
    official: "https://www.vatican.va/content/catechism/en/prologue/iv_structure_of_this_catechism.html",
  },
  {
    id: "initiation-journey",
    pillar: "sacraments",
    title: "The journey of Christian initiation",
    cite: "CCC 1229–1233",
    keywords: "ocia rcia catechumenate initiation journey baptism confirmation eucharist",
    summary: "The Catechism teaches that becoming a Christian is a journey: proclamation of the Word, conversion, profession of faith, Baptism, the gift of the Holy Spirit, and admission to the Eucharist.",
    beginner: "OCIA restores this staged path for adults. The Catechism still names the older English title, RCIA. In the United States the current title is OCIA. The parish rites mark the steps; they accompany the slow work of conversion. Adult initiation often culminates at the Easter Vigil.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/iii_how_is_the_sacrament_of_baptism_celebrated.html",
  },
  {
    id: "god-faith",
    pillar: "faith",
    title: "God and the desire for faith",
    cite: "CCC 27–30, 142–143",
    keywords: "god faith desire believe seek",
    summary: "The Catechism begins with the human heart: people are made for God, and faith is a free response to the God who first comes looking for us.",
    beginner: "Curiosity, longing, and even uncertainty can be the beginning of faith. You are not behind for asking where to start.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "scripture",
    pillar: "faith",
    title: "Scripture and Tradition",
    cite: "CCC 80–83, 101–108",
    keywords: "bible scripture tradition gospel word of god ambo",
    summary: "Catholics receive God's revelation through Sacred Scripture and Sacred Tradition, both guarded and interpreted by the Church.",
    beginner: "At Mass, the readings are God speaking to the Church now. A beginner can start with the Gospel, read slowly, and return to the Sunday readings each week.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "jesus",
    pillar: "faith",
    title: "Jesus Christ",
    cite: "CCC 422–429, 456–460",
    keywords: "jesus christ incarnation son of god lord savior",
    summary: "The heart of the Creed is Jesus Christ: true God and true man, who became one of us, died, and rose for our salvation.",
    beginner: "When Catholics bow at the Holy Name of Jesus, they are honoring this mystery, not performing a custom for its own sake.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "church",
    pillar: "faith",
    title: "The Church",
    cite: "CCC 748–757, 811–812",
    keywords: "church catholic one holy apostolic parish fathers ignatius irenaeus",
    summary: "The Church is the People of God, the Body of Christ, and the temple of the Holy Spirit. She is one, holy, catholic, and apostolic.",
    beginner: "A modest parish church and a great cathedral belong to the same Church. The building changes; the faith does not. When you are ready to ask how the early Christians recognized that Church, the Fathers can help.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "mary",
    pillar: "faith",
    title: "Mary, Mother of Christ",
    cite: "CCC 963–970",
    keywords: "mary mother virgin hail mary",
    summary: "The Catechism teaches that Mary is the Mother of God because her son is God made man, and that she is also mother of the Church.",
    beginner: "Honoring Mary keeps the eyes on her Son. Catholics ask her to pray with them and for them. The Rosary is one simple way to do that while meditating on Christ's life.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "saints",
    pillar: "faith",
    title: "The communion of saints",
    cite: "CCC 946–962",
    keywords: "saints communion heaven prayer intercession",
    summary: "The communion of saints is the unity of Christ's members on earth, in purification, and in heaven.",
    beginner: "This is why Catholics may ask a saint to pray for them, just as they might ask a friend on earth.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "liturgy",
    pillar: "sacraments",
    title: "The liturgy",
    cite: "CCC 1066–1070",
    keywords: "liturgy mass worship celebration",
    summary: "The liturgy is the public worship of the Church, in which Christ continues the work of salvation and the Church gives glory to the Father.",
    beginner: "Mass can feel unfamiliar at first. The Catechism treats it as the Church's shared prayer, a form of worship you can learn by coming. The Easter Vigil is the high point of that same worship across the year.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "baptism",
    pillar: "sacraments",
    title: "Baptism",
    cite: "CCC 1213–1216",
    keywords: "baptism font water ocia catechumen initiation",
    summary: "Baptism is the gateway to Christian life. Through water and the word, a person is freed from sin, reborn as a child of God, and joined to the Church.",
    beginner: "Holy water at the church door recalls this beginning. If you are preparing for Baptism, these pages can walk with you, and a priest or catechist can help when you are ready. If you were already baptized, you keep that Baptism and are received into full communion.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1.index.html",
  },
  {
    id: "confirmation",
    pillar: "sacraments",
    title: "Confirmation",
    cite: "CCC 1285–1289",
    keywords: "confirmation holy spirit chrism seal",
    summary: "Confirmation strengthens Baptism with the gift of the Holy Spirit and binds a person more closely to the Church and her mission.",
    beginner: "Many adults in OCIA receive Confirmation together with Baptism or after being received into full communion. These pages can walk with you through the laying on of hands and the anointing, and a priest or catechist can help when you are ready.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_2.html",
  },
  {
    id: "eucharist",
    pillar: "sacraments",
    title: "The Eucharist",
    cite: "CCC 1324–1327, 1373–1378",
    keywords: "eucharist mass communion real presence transubstantiation tabernacle altar",
    summary: "The Eucharist is the source and summit of Christian life. In it Christ is truly, really, and substantially present under the appearances of bread and wine.",
    beginner: "This is why Catholics genuflect toward the tabernacle, and why those not yet able to receive still come to Mass with reverence. If you are preparing to receive for the first time, these pages can walk with you, and a priest or catechist can help when you are ready.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/i_the_eucharist_source_and_summit_of_ecclesial_life.html",
  },
  {
    id: "penance",
    pillar: "sacraments",
    title: "Penance and Reconciliation",
    cite: "CCC 1422–1424, 1440–1442",
    keywords: "confession penance reconciliation forgiveness sin",
    summary: "After Baptism, the sacrament of Penance reconciles the sinner with God and the Church through contrition, confession, and the priest's absolution.",
    beginner: "If you have never been to Confession, you are not expected to invent the steps alone. These pages can walk with you, and a priest or catechist can help when you are ready.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_4.html",
  },
  {
    id: "anointing",
    pillar: "sacraments",
    title: "Anointing of the Sick",
    cite: "CCC 1499–1501, 1514–1516",
    keywords: "anointing sick healing oil viaticum hospital priest",
    summary: "By the sacred anointing and the prayer of the priest, the Church commends the sick to Christ, asking for strength, peace, forgiveness, and healing according to God's will.",
    beginner: "There is no need to wait until the last hour. If someone is seriously ill, facing surgery, or growing frail, call a priest. These pages can walk with you, and the parish can help when you are ready.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_5.html",
  },
  {
    id: "marriage",
    pillar: "sacraments",
    title: "Marriage",
    cite: "CCC 1601–1605, 1625–1632",
    keywords: "marriage matrimony wedding covenant spouse vows",
    summary: "The matrimonial covenant, by which a man and a woman establish a partnership of the whole of life, is ordered to the good of the spouses and the procreation and education of children. Between baptized persons, Christ has raised this covenant to the dignity of a sacrament.",
    beginner: "If you are preparing for marriage, speak with the parish early. These pages can walk with you, and a priest or deacon can guide the preparation.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_three/article_7.html",
  },
  {
    id: "sacramentals",
    pillar: "sacraments",
    title: "Sacramentals and holy water",
    cite: "CCC 1667–1670",
    keywords: "sacramentals holy water blessing sign of the cross",
    summary: "Sacramentals are sacred signs instituted by the Church. They often include a prayer and a sign, such as the Sign of the Cross or holy water recalling Baptism.",
    beginner: "Holy water is not magic. It is a reminder that Christian life begins in Baptism and continues under God's blessing.",
    official: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_four/article_1/other_liturgical_celebrations.index.html",
  },
  {
    id: "sunday",
    pillar: "life",
    title: "Sunday and the Lord's Day",
    cite: "CCC 2177–2182",
    keywords: "sunday mass obligation lord's day holy day",
    summary: "Sunday is the foremost holy day of obligation. The Church asks the faithful to take part in Mass on Sundays and other holy days of obligation.",
    beginner: "If you are not yet Catholic, Sunday Mass is still a place to listen and pray. The obligation belongs to the baptized life you may be preparing to enter.",
    official: "https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_3/ii_the_lords_day.html",
  },
  {
    id: "commandments",
    pillar: "life",
    title: "The Ten Commandments",
    cite: "CCC 2052–2055, 2083",
    keywords: "commandments love god neighbor moral life",
    summary: "The Ten Commandments unfold the twofold love of God and neighbor. They are a path of freedom, not a list meant to crush a beginner.",
    beginner: "OCIA often returns to these commandments because Christian life is something to be lived, not only studied.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
  {
    id: "prayer",
    pillar: "prayer",
    title: "What prayer is",
    cite: "CCC 2558–2565",
    keywords: "prayer heart god relationship",
    summary: "Prayer is the living relationship of God's children with the Father, the Son, and the Holy Spirit. It rises from the heart.",
    beginner: "You do not need polished words. A simple turning of the heart toward God is already prayer.",
    official: "https://www.vatican.va/content/catechism/en/part_four/section_one.html",
  },
  {
    id: "our-father",
    pillar: "prayer",
    title: "The Our Father",
    cite: "CCC 2759–2760, 2773",
    keywords: "our father lord's prayer daily bread forgive",
    summary: "The Lord's Prayer is the summary of the whole Gospel and the prayer Jesus taught his disciples.",
    beginner: "At Mass, everyone who can is invited to pray it together. If you are still learning the words, you can follow quietly.",
    official: "https://www.vatican.va/content/catechism/en.html",
  },
];

const FATHERS = [
  {
    id: "why-fathers",
    title: "How the early Christians recognized the Church",
    writer: "A first path through the Fathers",
    when: "Catechumenate, and whenever the question of the Church arises",
    why: "Catholics believe Christ founded one Church, and that the Catholic Church is that Church. The earliest Christian writers help us see how the first generations recognized her: the bishop, the Eucharist, the faith handed on from the apostles, and Sunday worship.",
    quote: "Wherever the bishop shall appear, there let the multitude of the people also be; even as, wherever Jesus Christ is, there is the Catholic Church.",
    cite: "St. Ignatius of Antioch, Letter to the Smyrnaeans, 8",
    beginner: "Start here if you are asking why Catholics speak of one Church. These pages are short on purpose. Other Christians are brothers and sisters in Christ; the question of full communion is handled with honesty and charity, and your catechist can walk with you through it.",
    official: "https://www.newadvent.org/fathers/0109.htm",
  },
  {
    id: "ignatius",
    title: "The bishop, the Eucharist, and the Catholic Church",
    writer: "St. Ignatius of Antioch, c. A.D. 107",
    when: "When learning what 'catholic' and 'apostolic' meant in the first generations",
    why: "Ignatius was a bishop on his way to martyrdom in Rome. He writes as if the Church already had a visible shape: bishop, presbyters, deacons, and a Eucharist that is truly Christ's flesh.",
    quote: "See that you all follow the bishop, even as Jesus Christ does the Father, and the presbytery as you would the apostles; and reverence the deacons, as being the institution of God. Let no man do anything connected with the Church without the bishop. Let that be deemed a proper Eucharist, which is administered either by the bishop, or by one to whom he has entrusted it. Wherever the bishop shall appear, there let the multitude of the people also be; even as, wherever Jesus Christ is, there is the Catholic Church.",
    cite: "Letter to the Smyrnaeans, 8",
    beginner: "The word catholic means universal. Ignatius uses it for the Church gathered around Christ, with the bishop as a sign of unity. At your parish, the priest celebrates the Eucharist in communion with the bishop.",
    official: "https://www.newadvent.org/fathers/0109.htm",
  },
  {
    id: "clement",
    title: "Christ, the apostles, and the Church's order",
    writer: "St. Clement of Rome, c. A.D. 96",
    when: "When asking whether the Church's ministry was invented later",
    why: "Clement wrote from Rome to the church at Corinth. He describes a chain of sending: God sent Christ, Christ sent the apostles, and the apostles appointed ministers for those who would believe.",
    quote: "The apostles have preached the gospel to us from the Lord Jesus Christ; Jesus Christ from God. Christ therefore was sent forth by God, and the apostles by Christ. Both these appointments, then, were made in an orderly way, according to the will of God. ... Preaching through countries and cities, they appointed the first fruits of their labours, having first proved them by the Spirit, to be bishops and deacons of those who should afterwards believe.",
    cite: "Letter to the Corinthians, 42",
    beginner: "This is why Catholics speak of apostolic succession. The Church did not start over in a later century. She received a ministry meant to continue after the apostles.",
    official: "https://www.newadvent.org/fathers/1010.htm",
  },
  {
    id: "irenaeus",
    title: "The faith handed on through the bishops",
    writer: "St. Irenaeus of Lyons, c. A.D. 180",
    when: "When asking how the Church kept the apostles' teaching",
    why: "Irenaeus argued that the true faith is public, not a secret teaching. Anyone who wished to see the truth could look at the churches founded by the apostles and the succession of their bishops.",
    quote: "It is within the power of all, therefore, in every Church, who may wish to see the truth, to contemplate clearly the tradition of the apostles manifested throughout the whole world; and we are in a position to reckon up those who were by the apostles instituted bishops in the Churches, and to demonstrate the succession of these men to our own times.",
    cite: "Against Heresies, Book III, Chapter 3, 1",
    beginner: "Irenaeus also points to the Church of Rome, founded by Peter and Paul, as a sure witness to that apostolic faith. The Pope is the successor of Peter in that same service of unity.",
    official: "https://www.newadvent.org/fathers/0103303.htm",
  },
  {
    id: "justin",
    title: "Sunday worship that still looks familiar",
    writer: "St. Justin Martyr, c. A.D. 155",
    when: "When connecting the early Church with the Mass you attend now",
    why: "Justin described Christian Sunday worship for outsiders. The shape is already recognizable: readings, a homily, common prayer, and the Eucharist.",
    quote: "On the day called Sunday, all who live in cities or in the country gather together to one place, and the memoirs of the apostles or the writings of the prophets are read, as long as time permits; then, when the reader has ceased, the president verbally instructs, and exhorts to the imitation of these good things. Then we all rise together and pray... bread and wine and water are brought, and the president in like manner offers prayers and thanksgivings... and the people assent, saying Amen.",
    cite: "First Apology, 67",
    beginner: "Justin also says Christians do not receive the Eucharist as common bread and common drink, but as the flesh and blood of Jesus. That is the same faith the Church professes at Mass today.",
    official: "https://www.newadvent.org/fathers/0126.htm",
  },
];

const CHURCH_SPOTS = [
  { id: "holy-water", label: "1", top: "86%", left: "38%", title: "Holy water", body: "Near the door, many people touch holy water and make the Sign of the Cross. If you are unsure, you may simply enter quietly.", ccc: "sacramentals" },
  { id: "font", label: "2", top: "78%", left: "16%", title: "Baptismal font", body: "Here the Church baptizes. Even a visitor can pause and remember that Christian life begins in water and the Spirit.", ccc: "baptism" },
  { id: "nave", label: "3", top: "62%", left: "48%", title: "The nave", body: "This is the people's place. Sit, listen, and pray. You do not have to know every gesture yet.", ccc: "church" },
  { id: "confessional", label: "4", top: "58%", left: "86%", title: "The confessional", body: "This is where baptized Catholics meet Christ's mercy in Confession. A visitor may look, and later ask the parish when Confessions are heard.", ccc: "penance" },
  { id: "ambo", label: "5", top: "40%", left: "28%", title: "The ambo", body: "The Scriptures are read from here. When the Gospel is proclaimed, the people stand.", ccc: "scripture" },
  { id: "altar", label: "6", top: "34%", left: "50%", title: "The altar", body: "The altar is the table of the Eucharistic sacrifice. It is treated with great reverence.", ccc: "eucharist" },
  { id: "tabernacle", label: "7", top: "36%", left: "74%", title: "The tabernacle", body: "The Blessed Sacrament is reserved here. The red lamp nearby is a quiet sign of Christ's presence. At your parish it may be in another place; follow the lamp.", ccc: "eucharist" },
];

const defaultState = () => ({
  screen: "welcome",
  journey: null,
  skippedJourney: false,
  massStep: 0,
  massWhy: false,
  confessionStep: 0,
  confessionWhy: false,
  confessionQuestion: 0,
  confessionExam: null,
  communionStep: 0,
  communionWhy: false,
  communionQuestion: 0,
  baptismStep: 0,
  baptismWhy: false,
  baptismQuestion: 0,
  confirmationStep: 0,
  confirmationWhy: false,
  confirmationQuestion: 0,
  vigilStep: 0,
  vigilWhy: false,
  vigilQuestion: 0,
  receptionStep: 0,
  receptionWhy: false,
  receptionQuestion: 0,
  beginStep: 0,
  beginWhy: false,
  beginQuestion: 0,
  anointingStep: 0,
  anointingWhy: false,
  anointingQuestion: 0,
  rosaryStep: 0,
  rosaryWhy: false,
  rosaryQuestion: 0,
  rosarySet: "joyful",
  thursdayStep: 0,
  thursdayWhy: false,
  thursdayQuestion: 0,
  fridayStep: 0,
  fridayWhy: false,
  fridayQuestion: 0,
  adorationStep: 0,
  adorationWhy: false,
  adorationQuestion: 0,
  stationsStep: 0,
  stationsWhy: false,
  stationsQuestion: 0,
  marriageStep: 0,
  marriageWhy: false,
  marriageQuestion: 0,
  scriptureStep: 0,
  scriptureWhy: false,
  scriptureQuestion: 0,
  teachLittle: true,
  mobilityAsAble: true,
  largeType: false,
  termQuery: "",
  practiceStep: 0,
  practiceRevealed: {},
  parishSaved: false,
  parishCard: {
    name: "",
    massTime: "",
    confessionTime: "",
    communionCustom: "unsure",
    baptized: "",
    sponsor: "",
    nextRite: "",
    nextDate: "",
    notes: "",
  },
  rhythmOpen: null,
  rhythmDone: {},
  prayerGroup: "fundamental",
  prayerOpen: null,
  termOpen: null,
  catechismPillar: "all",
  catechismTopic: null,
  catechismQuery: "",
  catechismView: "pillars",
  ociaPeriod: "inquiry",
  ociaRole: "catechumen",
  fatherOpen: null,
  churchSpot: "tabernacle",
  firstMassOpen: 0,
  journal: "",
  exploreGroup: "mass",
  history: [],
});

let state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved) return defaultState();
    const merged = { ...defaultState(), ...saved, history: [] };
    if (!("ociaPeriod" in saved) && merged.journey) {
      merged.ociaPeriod = defaultOciaPeriodForJourney(merged.journey);
    }
    if (!("ociaRole" in saved) && (merged.journey === "returning" || merged.journey === "deepen")) {
      merged.ociaRole = "candidate";
    }
    if (!PRAYER_GROUPS.some((group) => group.id === merged.prayerGroup)) {
      merged.prayerGroup = "fundamental";
    }
    merged.confessionExam = null;
    merged.practiceStep = 0;
    merged.practiceRevealed = {};
    merged.parishSaved = false;
    merged.parishCard = { ...defaultState().parishCard, ...(saved.parishCard || {}) };
    if (merged.massStep >= MASS_STEPS.length) merged.massStep = 0;
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState() {
  const { history, confessionExam, practiceStep, practiceRevealed, parishSaved, ...rest } = state;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyDisplayPrefs() {
  document.documentElement.classList.toggle("large-type", Boolean(state.largeType));
}

function clearParishSaved() {
  state.parishSaved = false;
  const note = [...document.querySelectorAll(".note")].find((item) => item.textContent.trim() === "Saved on this device.");
  if (note) note.remove();
}

function pinWalkNav() {
  const app = document.getElementById("app");
  const screen = app.querySelector(".screen");
  if (!screen || !screen.querySelector(".progress")) return;
  const actions = [...screen.querySelectorAll(".actions")].pop();
  if (!actions) return;
  const buttons = [...actions.querySelectorAll("button")];
  const next = buttons.find((button) => /^(Next|Finish this walkthrough)$/.test(button.textContent.trim()));
  const prev = buttons.find((button) => button.textContent.trim() === "Previous");
  if (!next || !prev) return;
  const nav = document.createElement("div");
  nav.className = "walk-nav";
  actions.after(nav);
  nav.append(next, prev);
  if (![...actions.children].length) actions.remove();
}

function prayerWords(text) {
  return String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
}

function practiceMarkup(prayer) {
  const words = prayerWords(prayer.text);
  if (state.practiceStep <= 0) {
    return `<div class="prayer-text">${escapeHtml(prayer.text)}</div>`;
  }
  if (state.practiceStep === 1) {
    return `<div class="prayer-text">${words.map((word, index) => {
      const hide = word.replace(/[^A-Za-z]/g, "").length > 3 && index % 3 === 1;
      if (!hide || state.practiceRevealed[index]) return `${escapeHtml(word)} `;
      return `<button class="practice-blank" data-practice-reveal="${index}" aria-label="Show the missing word">_____</button> `;
    }).join("")}</div>`;
  }
  if (state.practiceStep === 2) {
    return `<div class="prayer-text">${words.map((word) => {
      const letters = word.replace(/[^A-Za-z]/g, "");
      return letters ? `${escapeHtml(letters[0])} ` : "";
    }).join("")}</div>`;
  }
  return `<div class="note">Put the phone down if you can. Pray the prayer as you are able. Beginning again is enough. No one is scoring this.</div>`;
}

function go(screen) {
  if (state.screen === "confession-walk" && screen !== "confession-walk") state.confessionExam = null;
  state.history.push(state.screen);
  state.screen = screen;
  saveState();
  render();
}

function back() {
  if (state.screen === "confession-walk") state.confessionExam = null;
  state.screen = state.history.pop() || "home";
  saveState();
  render();
}

function journeyLabel() {
  return JOURNEYS.find((item) => item.id === state.journey)?.title || "Exploring at your own pace";
}

function currentJourneyPath() {
  return JOURNEY_PATHS[state.journey] || null;
}

function openPathStep(index) {
  const path = currentJourneyPath();
  const step = path?.steps[index];
  if (!step) return;
  if (step.ociaPeriod) state.ociaPeriod = step.ociaPeriod;
  if (step.prayer) {
    const prayer = PRAYERS.find((item) => item.id === step.prayer);
    if (prayer) state.prayerGroup = prayer.group;
    state.prayerOpen = step.prayer;
    return go("prayer");
  }
  if (step.ccc) {
    state.catechismTopic = step.ccc;
    return go("catechism-topic");
  }
  if (step.father) {
    state.fatherOpen = step.father;
    return go("father");
  }
  if (step.go) return go(step.go);
}

function stainedGlass() {
  return `
    <svg class="mark" viewBox="0 0 160 160" role="img" aria-label="Stained glass window with a golden road and a cross">
      <defs>
        <radialGradient id="glow" cx="50%" cy="36%" r="58%">
          <stop offset="0%" stop-color="#f6e3b4"/>
          <stop offset="48%" stop-color="#c9a15d"/>
          <stop offset="100%" stop-color="#5a2f68"/>
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="74" fill="#3b2148"/>
      <circle cx="80" cy="80" r="66" fill="url(#glow)"/>
      <path d="M80 16 L80 144" stroke="#f4ead6" stroke-width="3"/>
      <path d="M16 80 L144 80" stroke="#f4ead6" stroke-width="3"/>
      <path d="M32 32 L128 128" stroke="#f4ead6" stroke-width="2.5"/>
      <path d="M128 32 L32 128" stroke="#f4ead6" stroke-width="2.5"/>
      <path d="M80 128 C72 104, 66 88, 80 62 C94 88, 88 104, 80 128 Z" fill="#f0d48a"/>
      <rect x="75" y="42" width="10" height="42" rx="1.5" fill="#fff8ea"/>
      <rect x="62" y="54" width="36" height="10" rx="1.5" fill="#fff8ea"/>
      <circle cx="80" cy="80" r="66" fill="none" stroke="#f6f0e4" stroke-width="4"/>
      <circle cx="80" cy="80" r="73" fill="none" stroke="#2a1633" stroke-width="5"/>
    </svg>
  `;
}

function churchArt() {
  return `
    <svg viewBox="0 0 360 280" aria-hidden="true">
      <rect width="360" height="280" fill="#1a0d24"/>
      <rect x="28" y="16" width="304" height="248" rx="10" fill="#2a1836"/>
      <rect x="28" y="16" width="304" height="92" fill="#3a2148"/>
      <path d="M48 78 V42 a22 22 0 0 1 44 0 v36 Z" fill="#3d6ea8"/>
      <path d="M52 74 V46 a18 18 0 0 1 36 0 v28 Z" fill="#e4c36a"/>
      <path d="M268 78 V42 a22 22 0 0 1 44 0 v36 Z" fill="#8a3d62"/>
      <path d="M272 74 V46 a18 18 0 0 1 36 0 v28 Z" fill="#d9784a"/>
      <rect x="162" y="28" width="36" height="52" fill="#f3e6c8"/>
      <rect x="170" y="36" width="20" height="36" fill="#c9a24a"/>
      <rect x="174" y="22" width="12" height="28" fill="#f7f0e4"/>
      <rect x="168" y="30" width="24" height="8" fill="#f7f0e4"/>
      <rect x="86" y="92" width="34" height="26" rx="3" fill="#c9a24a"/>
      <rect x="92" y="86" width="22" height="8" fill="#e4c36a"/>
      <rect x="138" y="86" width="84" height="28" rx="3" fill="#c9a24a"/>
      <rect x="148" y="78" width="64" height="12" rx="2" fill="#f3e6c8"/>
      <rect x="248" y="78" width="30" height="38" rx="3" fill="#f3e6c8"/>
      <rect x="256" y="70" width="14" height="10" fill="#e4c36a"/>
      <circle cx="263" cy="66" r="5" fill="#d24b4b"/>
      <rect x="70" y="140" width="220" height="14" rx="4" fill="#4a3158"/>
      <rect x="70" y="164" width="220" height="14" rx="4" fill="#4a3158"/>
      <rect x="70" y="188" width="220" height="14" rx="4" fill="#4a3158"/>
      <rect x="70" y="212" width="220" height="14" rx="4" fill="#4a3158"/>
      <ellipse cx="64" cy="214" rx="16" ry="18" fill="#5a3d68"/>
      <ellipse cx="64" cy="210" rx="10" ry="8" fill="#7eb0c8"/>
      <rect x="292" y="148" width="28" height="52" rx="3" fill="#8a6240"/>
      <rect x="298" y="156" width="16" height="22" fill="#6f4d32"/>
      <ellipse cx="136" cy="242" rx="12" ry="10" fill="#5a3d68"/>
      <ellipse cx="136" cy="240" rx="7" ry="5" fill="#7eb0c8"/>
      <rect x="154" y="236" width="52" height="28" fill="#8a6240"/>
      <rect x="174" y="244" width="12" height="20" fill="#6f4d32"/>
    </svg>
  `;
}

function catechismLink(topicId, label = "Open in the Catechism") {
  if (!topicId) return "";
  return `<button class="secondary" data-ccc="${topicId}">${label}</button>`;
}

function prayerLink(prayerId, label = "Learn this prayer") {
  if (!prayerId) return "";
  return `<button class="secondary" data-prayer="${prayerId}">${label}</button>`;
}

function citeIncludesParagraph(cite, query) {
  if (!/^\d+$/.test(query)) return false;
  const paragraph = Number(query);
  const ranges = [...cite.matchAll(/(\d+)\s*[–-]\s*(\d+)/g)];
  if (ranges.some((match) => paragraph >= Number(match[1]) && paragraph <= Number(match[2]))) return true;
  return (cite.match(/\d+/g) || []).includes(query);
}

function topicOciaPeriods(topicId) {
  return TOPIC_OCIA[topicId] || [];
}

function topicsForOciaPeriod(periodId) {
  return CATECHISM_TOPICS.filter((topic) => topicOciaPeriods(topic.id).includes(periodId));
}

function filteredCatechismTopics() {
  const query = (state.catechismQuery || "").trim().toLowerCase();
  return CATECHISM_TOPICS.filter((topic) => {
    const pillarOk = state.catechismView === "ocia" || state.catechismPillar === "all" || topic.pillar === state.catechismPillar || topic.id === "four-pillars";
    const ociaOk = state.catechismView !== "ocia" || topicOciaPeriods(topic.id).includes(state.ociaPeriod);
    if (!query) return pillarOk && ociaOk;
    const haystack = `${topic.title} ${topic.cite} ${topic.keywords} ${topic.summary} ${topic.beginner}`.toLowerCase();
    return haystack.includes(query) || citeIncludesParagraph(topic.cite, query);
  });
}

function defaultOciaPeriodForJourney(journey) {
  if (journey === "curious" || journey === "finding") return "inquiry";
  if (journey === "sacraments") return "purification";
  if (journey === "ocia" || journey === "considering" || journey === "returning") return "catechumenate";
  if (journey === "deepen") return "mystagogy";
  return state.ociaPeriod || "inquiry";
}

function topbar(title) {
  return `
    <div class="topbar">
      <button class="back" data-action="back">Back</button>
      <span class="meta">${title}</span>
    </div>
  `;
}

const HELP_GROUPS = [
  {
    id: "mass",
    title: "Mass and the parish",
    art: "art/tile-parish.jpg",
    items: [
      { go: "first-mass", badge: "Walk Me Through Mass", title: "Prepare for your first Mass", detail: "What to wear, where to sit, and what happens when you arrive.", art: "art/tile-parish.jpg" },
      { go: "mass", badge: "Follow along", title: "Pray the shape of the Mass", detail: "Stand, sit, kneel as able, and learn the little gestures.", art: "art/tile-mass.jpg" },
      { go: "pew", badge: "In the pew", title: "Open a Sunday pew card", detail: "Where we are, what to do, and the people's part, in a short list.", art: "art/tile-pew.jpg" },
      { go: "church", badge: "My Local Parish", title: "Explore a modest church", detail: "Tap holy water, the font, nave, confessional, ambo, altar, and tabernacle.", art: "art/tile-parish.jpg" },
      { go: "parish-card", badge: "My parish card", title: "Keep parish times and OCIA dates", detail: "A private card for this device: parish, Mass time, sponsor, and the next rite.", art: "art/tile-pew.jpg" },
    ],
  },
  {
    id: "sacraments",
    title: "The sacraments",
    art: "art/tile-baptism.jpg",
    items: [
      { go: "confession", badge: "Confession", title: "Walk through Reconciliation", detail: "Prepare gently, know what happens, and receive God's mercy.", art: "art/tile-confession.jpg" },
      { go: "communion", badge: "Holy Communion", title: "Walk through receiving Communion", detail: "Prepare gently, know what to do, and receive Christ with reverence.", art: "art/tile-mass.jpg" },
      { go: "baptism", badge: "Baptism", title: "Walk through Baptism", detail: "Prepare gently, come to the font, and begin life as a child of God.", art: "art/tile-baptism.jpg" },
      { go: "confirmation", badge: "Confirmation", title: "Walk through Confirmation", detail: "Prepare gently, receive the seal of the Spirit, and live as a witness.", art: "art/tile-spirit.jpg" },
      { go: "vigil", badge: "Easter Vigil", title: "Walk through the holy night", detail: "See the fire, the readings, the font, and the first Easter Communion.", art: "art/tile-vigil.jpg" },
      { go: "reception", badge: "Full communion", title: "Walk through reception", detail: "For those already baptized, who keep that Baptism and profess the faith.", art: "art/tile-ocia.jpg" },
      { go: "anointing", badge: "Anointing of the Sick", title: "Walk through the sacrament of healing", detail: "Call a priest, pray with the Church, and receive strength and peace.", art: "art/tile-anointing.jpg" },
      { go: "marriage", badge: "Marriage", title: "Learn about the sacrament of Marriage", detail: "A covenant, parish preparation, and the lifelong yes.", art: "art/tile-marriage.jpg" },
    ],
  },
  {
    id: "prayer",
    title: "Prayer",
    art: "art/tile-prayer.jpg",
    items: [
      { go: "prayers", badge: "Common prayers", title: "Learn the prayers of the Church", detail: "Fundamental prayers, Our Lady, daily prayers, the Divine Mercy Chaplet, and more.", art: "art/tile-prayer.jpg" },
      { go: "rhythm", badge: "The Rhythm of Faith", title: "Learn a simple daily prayer", detail: "Begin with the Sign of the Cross and a gentle evening examen.", art: "art/tile-rhythm.jpg" },
      { go: "rosary", badge: "The Rosary", title: "Walk through the Rosary", detail: "Decades, mysteries, and a simple way to pray with Mary.", art: "art/tile-rosary.jpg" },
      { go: "adoration", badge: "Adoration", title: "Visit the Blessed Sacrament", detail: "A quiet prayer before Christ present in the Eucharist.", art: "art/tile-adoration.jpg" },
    ],
  },
  {
    id: "lent",
    title: "Lent and Holy Week",
    art: "art/tile-cross.jpg",
    items: [
      { go: "stations", badge: "Lent", title: "Walk the Stations of the Cross", detail: "Fourteen stations that follow Jesus to the Cross and the tomb.", art: "art/tile-cross.jpg" },
      { go: "triduum", badge: "Holy Week", title: "Walk through the Triduum", detail: "Holy Thursday, Good Friday, and the way to the Easter Vigil.", art: "art/tile-vigil.jpg" },
    ],
  },
  {
    id: "learn",
    title: "Learn and begin",
    art: "art/tile-catechism.jpg",
    items: [
      { go: "begin-ocia", badge: "Beginning OCIA", title: "Learn how to begin with a parish", detail: "Finding a church, the first conversation, and the questions you can bring.", art: "art/tile-ocia.jpg" },
      { go: "ocia", badge: "OCIA and the Catechism", title: "Line up the CCC with your OCIA period", detail: "Inquiry, catechumenate, Lent, the sacraments, and mystagogy, with the matching Catechism readings.", art: "art/tile-ocia.jpg" },
      { go: "catechism", badge: "The Catechism", title: "Learn what the Church teaches", detail: "The four pillars, beginner explanations, and the official paragraph numbers.", art: "art/tile-catechism.jpg" },
      { go: "scripture", badge: "Scripture", title: "Learn a first path through the Bible", detail: "Begin with the Gospel, read slowly, and hear the word at Mass.", art: "art/tile-scripture.jpg" },
      { go: "language", badge: "The language of the Church", title: "Look up unfamiliar words", detail: "Narthex, ambo, tabernacle, OCIA, and other words you will hear.", art: "art/tile-words.jpg" },
      { go: "journal", badge: "My Journal", title: "Keep a private note", detail: "Write what struck you. This stays on this device.", art: "art/tile-journal.jpg" },
    ],
  },
];

function helpByGo(goId) {
  for (const group of HELP_GROUPS) {
    const item = group.items.find((entry) => entry.go === goId);
    if (item) return item;
  }
  return null;
}

function swipeCard(item) {
  return `
    <button class="swipe-card" data-go="${item.go}">
      <img src="${item.art}" alt="" />
      <strong>${item.title}</strong>
      <span>${item.badge}</span>
    </button>
  `;
}

function tileCard(item) {
  return `
    <button class="tile-card" data-go="${item.go}">
      <img src="${item.art}" alt="" />
      <strong>${item.title}</strong>
      <span>${item.detail}</span>
    </button>
  `;
}

function tabIcon(name) {
  if (name === "home") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2 3.5 10.4V21h6.2v-6.1h4.6V21h6.2V10.4L12 3.2z"/></svg>`;
  }
  if (name === "explore") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"/></svg>`;
  }
  if (name === "prayers") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 3h2v7h7v2h-7v9h-2v-9H4v-2h7V3z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12.2a4.1 4.1 0 1 0-4.1-4.1A4.1 4.1 0 0 0 12 12.2zm0 1.8c-3.5 0-7.4 1.8-7.4 4.2V20h14.8v-1.8c0-2.4-3.9-4.2-7.4-4.2z"/></svg>`;
}

function activeTab() {
  const screen = state.screen;
  if (screen === "home" || screen === "path") return "home";
  if (screen === "prayers" || screen === "prayer" || screen === "practice") return "prayers";
  if (["me", "settings", "journal", "parish-card"].includes(screen)) return "me";
  if (screen === "welcome" || screen === "journey") return "";
  return "explore";
}

function tabBar() {
  if (state.screen === "welcome" || state.screen === "journey") return "";
  const current = activeTab();
  const tabs = [
    { id: "home", label: "Home" },
    { id: "explore", label: "Explore" },
    { id: "prayers", label: "Prayers" },
    { id: "me", label: "Me" },
  ];
  return `
    <nav class="tabbar" aria-label="Main areas">
      ${tabs.map((tab) => `
        <button class="${current === tab.id ? "active" : ""}" data-tab="${tab.id}" aria-current="${current === tab.id ? "page" : "false"}">
          ${tabIcon(tab.id)}
          <span>${tab.label}</span>
        </button>
      `).join("")}
    </nav>
  `;
}

function renderWelcome() {
  return `
    <section class="screen welcome">
      <div>
        <img class="welcome-art" src="art/welcome-glass.jpg" alt="Stained glass church door with warm gold light on a path" />
        <p class="kicker">A companion for the first steps</p>
        <h1>My Road to Rome</h1>
        <p class="tagline">A Light Unto My Path</p>
        <p class="scripture">Psalm 119:105</p>
        <p class="lede">Welcome, Pilgrim. You do not have to know the prayers, the gestures, or even whether you want to become Catholic. You are welcome here.</p>
      </div>
      <div class="actions">
        <button class="primary" data-action="begin">Begin My Journey</button>
      </div>
    </section>
  `;
}

function renderJourney() {
  return `
    <section class="screen">
      ${topbar("Your journey")}
      <p class="kicker">Begin gently</p>
      <h2>Where are you on your journey?</h2>
      <p class="lede">Wherever you are, you're welcome here. Each place has a gentle path, with a few next steps that fit that person.</p>
      <div class="stack" style="margin-top:16px">
        ${JOURNEYS.map((item) => `
          <button class="choice ${state.journey === item.id ? "selected" : ""}" data-journey="${item.id}">
            <strong>${item.title}</strong>
            <span>${item.detail}</span>
          </button>
        `).join("")}
      </div>
      <div class="actions">
        <button class="secondary" data-action="skip-journey">Skip for now</button>
      </div>
    </section>
  `;
}

function renderPath() {
  const path = currentJourneyPath();
  if (!path) return renderHome();
  return `
    <section class="screen">
      ${topbar("Your path")}
      <p class="kicker">${path.kicker}</p>
      <h2>${path.title}</h2>
      <p class="lede">${journeyLabel()}</p>
      <p class="soft">${path.welcome}</p>
      <div class="note">${path.note}</div>
      <div class="stack" style="margin-top:16px">
        ${path.steps.map((step, index) => `
          <button class="choice path-step" data-path-step="${index}">
            <span class="path-num">${index + 1}</span>
            <strong>${step.title}</strong>
            <span>${step.body}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        This path is a companion. Your parish, sponsor, priest, or catechist remains the living guide.
      </div>
      <div class="actions">
        <button class="primary" data-path-step="0">Start with the first step</button>
        <button class="secondary" data-go="explore">See all the helps</button>
        <button class="secondary" data-go="journey">Choose a different place on the journey</button>
      </div>
    </section>
  `;
}

function renderHome() {
  const path = currentJourneyPath();
  const ociaNote = path
    ? path.note
    : "Start with the need that feels most urgent today. Nothing here has to be finished at once.";
  const firstMass = helpByGo("first-mass");
  const prayers = helpByGo("prayers");
  const pew = helpByGo("pew");

  return `
    <section class="screen home-screen">
      <div class="home-hero">
        <img src="art/hero-home.jpg" alt="Stained glass road leading to a small parish church under a night sky" />
        <div class="hero-copy">
          <p class="kicker">My Road to Rome</p>
          <h1>Come as you are.</h1>
          <p class="lede">${journeyLabel()}</p>
        </div>
      </div>
      <div class="home-body">
        <p class="soft">${ociaNote}</p>
        <div class="shortcut-row">
          <button class="shortcut" data-go="first-mass">
            <img src="${firstMass.art}" alt="" />
            <span>First Mass</span>
          </button>
          <button class="shortcut" data-go="prayers">
            <img src="${prayers.art}" alt="" />
            <span>Prayers</span>
          </button>
          <button class="shortcut" data-go="pew">
            <img src="${pew.art}" alt="" />
            <span>Pew card</span>
          </button>
        </div>
        <div class="verse-card">
          <p>A Light Unto My Path</p>
          <span>Psalm 119:105</span>
        </div>
        ${path ? `
          <div class="why" style="margin-top:16px">
            <strong>Your next steps</strong>
            <p class="soft">${path.welcome}</p>
          </div>
          <div class="stack" style="margin-top:12px">
            ${path.steps.slice(0, 3).map((step, index) => `
              <button class="choice path-step" data-path-step="${index}">
                <span class="path-num">${index + 1}</span>
                <strong>${step.title}</strong>
                <span>${step.body}</span>
              </button>
            `).join("")}
          </div>
          <div class="actions" style="margin-top:12px">
            <button class="primary" data-go="path">See my full path</button>
          </div>
        ` : `
          <div class="note">
            When you are ready, choose where you are on the journey. Each place has a gentle path.
          </div>
          <div class="actions" style="margin-top:12px">
            <button class="primary" data-go="journey">Choose where I am</button>
          </div>
        `}
        ${HELP_GROUPS.map((group) => `
          <div class="swipe-section">
            <div class="swipe-head">
              <h3>${group.title}</h3>
              <button data-explore-group="${group.id}">See all</button>
            </div>
            <div class="swipe-row">
              ${group.items.map(swipeCard).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderExplore() {
  return `
    <section class="screen explore-screen">
      <div class="home-hero">
        <img src="art/hero-home.jpg" alt="" />
        <div class="hero-copy">
          <p class="kicker">Browse the helps</p>
          <h1>Explore</h1>
          <p class="lede">Every walkthrough, prayer, and parish help is still here. Open a group, then choose what you need today.</p>
        </div>
      </div>
      <div class="explore-body">
        <div class="explore-grid">
          ${HELP_GROUPS.map((group) => `
            <button class="group-tile" data-explore-group="${group.id}">
              <img src="${group.art}" alt="" />
              <strong>${group.title}</strong>
            </button>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderExploreGroup() {
  const group = HELP_GROUPS.find((item) => item.id === state.exploreGroup) || HELP_GROUPS[0];
  return `
    <section class="screen">
      ${topbar("Explore")}
      <p class="kicker">A group of helps</p>
      <h2>${group.title}</h2>
      <p class="lede">Tap a card to open that help. You can come back here whenever you want.</p>
      <div class="help-grid" style="margin-top:16px">
        ${group.items.map(tileCard).join("")}
      </div>
    </section>
  `;
}

function renderMe() {
  return `
    <section class="screen me-screen">
      <div class="home-hero">
        <img src="art/welcome-glass.jpg" alt="" />
        <div class="hero-copy">
          <p class="kicker">This device</p>
          <h1>Me</h1>
          <p class="lede">${state.journey ? journeyLabel() : "No journey place is chosen yet."}</p>
        </div>
      </div>
      <div class="me-body">
        <div class="stack">
          ${state.journey ? `<button class="choice" data-go="path"><strong>See my path</strong><span>The next steps that fit where you are.</span></button>` : ""}
          <button class="choice" data-go="journey"><strong>Change where I am on the journey</strong><span>Curiosity, OCIA, returning, or still finding the way.</span></button>
          <button class="choice" data-go="journal"><strong>Keep a private note</strong><span>Write what struck you. This stays on this device.</span></button>
          <button class="choice" data-go="parish-card"><strong>Open my parish card</strong><span>Mass times, sponsor, and the next rite, kept on this device.</span></button>
          <button class="choice" data-go="pew"><strong>Open the Sunday pew card</strong><span>Where we are, what to do, and the people's part.</span></button>
          <button class="choice" data-go="settings"><strong>Settings</strong><span>Larger type, little teachings, and standing or kneeling as able.</span></button>
        </div>
        <p class="footer-note">This first version is a companion for learning. It does not replace your parish, sponsor, or catechist.</p>
      </div>
    </section>
  `;
}

function renderFirstMass() {
  return `
    <section class="screen">
      ${topbar("Before My First Mass")}
      <p class="kicker">Walk Me Through Mass</p>
      <h2>You are welcome at Mass.</h2>
      <p class="lede">These are the questions people often carry in the parking lot. Tap one, then practice the Mass when you are ready.</p>
      <div class="lead-action">
        <button class="primary" data-go="mass">Practice following Mass</button>
      </div>
      <div class="actions" style="margin-top:10px">
        <button class="secondary" data-go="pew">Open the Sunday pew card</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${FIRST_MASS.map((entry, index) => `
          <button class="choice ${state.firstMassOpen === index ? "selected" : ""}" data-first="${index}">
            <strong>${entry.title}</strong>
            <span>${state.firstMassOpen === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="actions">
        <button class="secondary" data-go="communion">Walk through Holy Communion</button>
        <button class="secondary" data-go="church">Look around a parish first</button>
      </div>
    </section>
  `;
}

function renderMass() {
  if (state.massStep >= MASS_STEPS.length) state.massStep = 0;
  const step = MASS_STEPS[state.massStep];
  const posture = state.mobilityAsAble ? step.posture : step.posture.replace(" as able", "");
  return `
    <section class="screen">
      ${topbar("Follow Along at Mass")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.massStep + 1) / MASS_STEPS.length) * 100}%"></span></div>
      <div class="posture">${posture}</div>
      <h2 style="margin-top:12px">${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-why">${state.massWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.massWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "The readings" ? `<button class="secondary" data-go="scripture">Learn a first path through Scripture</button>` : ""}
        ${step.title === "Holy water and the Sign of the Cross" ? `<button class="secondary" data-go="baptism">Walk through Baptism</button>` : ""}
        ${step.title === "Holy Communion" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        <button class="secondary" data-go="pew">Open the Sunday pew card</button>
        <button class="primary" data-action="mass-next">${state.massStep === MASS_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="mass-prev" ${state.massStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderConfession() {
  return `
    <section class="screen">
      ${topbar("Confession")}
      <p class="kicker">Mercy, not a performance</p>
      <h2>You can come home.</h2>
      <p class="lede">Confession is the sacrament of God's mercy for baptized Catholics. These pages are a gentle guide. A priest can walk with you through anything that still feels unclear.</p>
      <div class="lead-action">
        <button class="primary" data-go="confession-walk">Walk through Confession</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${CONFESSION_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.confessionQuestion === index ? "selected" : ""}" data-confession-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.confessionQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        If you are preparing for Baptism, wait for that sacrament. Baptism forgives sins. Confession is for sins after Baptism.
      </div>
      <div class="actions">
        ${catechismLink("penance", "Open the Catechism on Penance")}
        ${prayerLink("contrition", "Learn the Act of Contrition")}
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/penance" target="_blank" rel="noreferrer">Read the USCCB guide to Penance</a>
      </div>
    </section>
  `;
}

function renderConfessionWalk() {
  const step = CONFESSION_STEPS[state.confessionStep] || CONFESSION_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through Confession")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.confessionStep + 1) / CONFESSION_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${step.exam ? `
        <p class="kicker" style="margin-top:18px">A gentle examination</p>
        <p class="soft">These reflections stay on this screen. They are not saved.</p>
        <div class="stack">
          ${CONFESSION_EXAM.map((entry, index) => `
            <button class="choice ${state.confessionExam === index ? "selected" : ""}" data-confession-exam="${index}">
              <strong>${entry.title}</strong>
              <span>${state.confessionExam === index ? entry.body : "Tap to reflect"}</span>
            </button>
          `).join("")}
        </div>
      ` : ""}
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-confession-why">${state.confessionWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.confessionWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Give thanks and do the penance" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        <button class="primary" data-action="confession-next">${state.confessionStep === CONFESSION_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="confession-prev" ${state.confessionStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderCommunion() {
  return `
    <section class="screen">
      ${topbar("Holy Communion")}
      <p class="kicker">Christ gives himself as food</p>
      <h2>You can come to the altar with reverence.</h2>
      <p class="lede">Holy Communion is the moment at Mass when Catholics receive the Body and Blood of Christ. These pages show the little steps. If you are not yet able to receive, you are still welcome at Mass, and your prayer is a real gift.</p>
      <div class="lead-action">
        <button class="primary" data-go="communion-walk">Walk through Holy Communion</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${COMMUNION_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.communionQuestion === index ? "selected" : ""}" data-communion-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.communionQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        If you are conscious of grave sin, the Church asks you to go to Confession before receiving Holy Communion.
      </div>
      <div class="actions">
        ${catechismLink("eucharist", "Open the Catechism on the Eucharist")}
        ${prayerLink("anima-christi", "Learn the Anima Christi")}
        <button class="secondary" data-go="confession">Walk through Confession</button>
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass/liturgy-of-the-eucharist/guidelines-for-the-reception-of-communion" target="_blank" rel="noreferrer">Read the USCCB guidelines for receiving Communion</a>
      </div>
    </section>
  `;
}

function renderCommunionWalk() {
  const step = COMMUNION_STEPS[state.communionStep] || COMMUNION_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through Holy Communion")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.communionStep + 1) / COMMUNION_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-communion-why">${state.communionWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.communionWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        <button class="primary" data-action="communion-next">${state.communionStep === COMMUNION_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="communion-prev" ${state.communionStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderBaptism() {
  return `
    <section class="screen">
      ${topbar("Baptism")}
      <p class="kicker">The gateway to Christian life</p>
      <h2>You can come to the font with trust.</h2>
      <p class="lede">Baptism is the first sacrament. Through water and the word, a person is freed from sin, reborn as a child of God, and joined to the Church. These pages are a gentle guide. If you were already baptized, you keep that Baptism.</p>
      <div class="lead-action">
        <button class="primary" data-go="baptism-walk">Walk through Baptism</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${BAPTISM_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.baptismQuestion === index ? "selected" : ""}" data-baptism-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.baptismQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        Baptism is given only once. A true Baptism with water in the name of the Trinity is not repeated.
      </div>
      <div class="actions">
        ${catechismLink("baptism", "Open the Catechism on Baptism")}
        <button class="secondary" data-go="confirmation">Walk through Confirmation</button>
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/baptism" target="_blank" rel="noreferrer">Read the USCCB guide to Baptism</a>
      </div>
    </section>
  `;
}

function renderBaptismWalk() {
  const step = BAPTISM_STEPS[state.baptismStep] || BAPTISM_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through Baptism")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.baptismStep + 1) / BAPTISM_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-baptism-why">${state.baptismWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.baptismWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Live as a child of God" ? `<button class="secondary" data-go="confirmation">Walk through Confirmation</button>` : ""}
        ${step.title === "Live as a child of God" ? `<button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>` : ""}
        <button class="primary" data-action="baptism-next">${state.baptismStep === BAPTISM_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="baptism-prev" ${state.baptismStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderConfirmation() {
  return `
    <section class="screen">
      ${topbar("Confirmation")}
      <p class="kicker">Sealed with the gift of the Spirit</p>
      <h2>You can receive this strengthening with trust.</h2>
      <p class="lede">Confirmation completes baptismal grace. The baptized person is sealed with the Holy Spirit and strengthened to live as a witness of Christ. These pages are a gentle guide. A priest or catechist can walk with you through anything that still feels unclear.</p>
      <div class="lead-action">
        <button class="primary" data-go="confirmation-walk">Walk through Confirmation</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${CONFIRMATION_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.confirmationQuestion === index ? "selected" : ""}" data-confirmation-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.confirmationQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        Confirmation is for the baptized. If you are conscious of grave sin, the Church asks you to go to Confession first.
      </div>
      <div class="actions">
        ${catechismLink("confirmation", "Open the Catechism on Confirmation")}
        ${prayerLink("come-holy-spirit", "Learn Come, Holy Spirit")}
        <button class="secondary" data-go="confession">Walk through Confession</button>
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/confirmation" target="_blank" rel="noreferrer">Read the USCCB guide to Confirmation</a>
      </div>
    </section>
  `;
}

function renderConfirmationWalk() {
  const step = CONFIRMATION_STEPS[state.confirmationStep] || CONFIRMATION_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through Confirmation")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.confirmationStep + 1) / CONFIRMATION_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-confirmation-why">${state.confirmationWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.confirmationWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Receive Holy Communion" || step.title === "Live as a witness" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        ${step.title === "Live as a witness" ? `<button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>` : ""}
        <button class="primary" data-action="confirmation-next">${state.confirmationStep === CONFIRMATION_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="confirmation-prev" ${state.confirmationStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderVigil() {
  return `
    <section class="screen">
      ${topbar("Easter Vigil")}
      <p class="kicker">The mother of all vigils</p>
      <h2>You can keep watch with the Church.</h2>
      <p class="lede">The Easter Vigil is the night liturgy of Holy Saturday. The Church blesses a new fire, hears the story of salvation, and celebrates the Resurrection. For many adults in OCIA, this is also the night of Baptism, Confirmation, and first Holy Communion. These pages are a gentle guide. Your parish remains the living path.</p>
      <div class="lead-action">
        <button class="primary" data-go="vigil-walk">Walk through the Easter Vigil</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${VIGIL_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.vigilQuestion === index ? "selected" : ""}" data-vigil-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.vigilQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        If you were already baptized, you keep that Baptism. Candidates profess the Catholic faith and usually receive Confirmation and the Eucharist.
      </div>
      <div class="actions">
        ${catechismLink("initiation-journey", "Open the Catechism on initiation")}
        <button class="secondary" data-go="triduum">Walk through the Triduum</button>
        <button class="secondary" data-go="baptism">Walk through Baptism</button>
        <button class="secondary" data-go="confirmation">Walk through Confirmation</button>
        <button class="secondary" data-go="communion">Walk through Holy Communion</button>
        <a class="secondary link-button" href="https://www.usccb.org/beliefs-and-teachings/who-we-teach/christian-initiation-of-adults" target="_blank" rel="noreferrer">Read the USCCB guide to Christian initiation</a>
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/triduum/roman-missal-and-the-easter-vigil" target="_blank" rel="noreferrer">Read the USCCB guide to the Easter Vigil</a>
      </div>
    </section>
  `;
}

function renderVigilWalk() {
  const step = VIGIL_STEPS[state.vigilStep] || VIGIL_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through the Easter Vigil")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.vigilStep + 1) / VIGIL_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-vigil-why">${state.vigilWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.vigilWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Come to the water" ? `<button class="secondary" data-go="baptism">Walk through Baptism</button>` : ""}
        ${step.title === "Be sealed with the Holy Spirit" ? `<button class="secondary" data-go="confirmation">Walk through Confirmation</button>` : ""}
        ${step.title === "Receive Holy Communion" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        ${step.title === "Go in the joy of Easter" ? `<button class="secondary" data-go="ocia" data-ocia-open="mystagogy">See the season of mystagogy</button>` : ""}
        <button class="primary" data-action="vigil-next">${state.vigilStep === VIGIL_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="vigil-prev" ${state.vigilStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderReception() {
  return `
    <section class="screen">
      ${topbar("Full communion")}
      <p class="kicker">For those already baptized</p>
      <h2>You can keep the Baptism you received.</h2>
      <p class="lede">Reception into full communion is the way a baptized Christian comes fully into the Catholic Church. These pages are a gentle guide. Your parish, sponsor, and priest remain the living path.</p>
      <div class="lead-action">
        <button class="primary" data-go="reception-walk">Walk through reception</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${RECEPTION_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.receptionQuestion === index ? "selected" : ""}" data-reception-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.receptionQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        A true Baptism is given only once. Candidates profess the Catholic faith and usually receive Confirmation and the Eucharist.
      </div>
      <div class="actions">
        ${catechismLink("initiation-journey", "Open the Catechism on initiation")}
        <button class="secondary" data-go="confession">Walk through Confession</button>
        <button class="secondary" data-go="confirmation">Walk through Confirmation</button>
        <button class="secondary" data-go="communion">Walk through Holy Communion</button>
        <a class="secondary link-button" href="https://www.usccb.org/beliefs-and-teachings/who-we-teach/christian-initiation-of-adults" target="_blank" rel="noreferrer">Read the USCCB guide to Christian initiation</a>
      </div>
    </section>
  `;
}

function renderReceptionWalk() {
  const step = RECEPTION_STEPS[state.receptionStep] || RECEPTION_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through reception")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.receptionStep + 1) / RECEPTION_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-reception-why">${state.receptionWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.receptionWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Celebrate Confession" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
        ${step.title === "Be sealed with the Holy Spirit" ? `<button class="secondary" data-go="confirmation">Walk through Confirmation</button>` : ""}
        ${step.title === "Receive Holy Communion" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        <button class="primary" data-action="reception-next">${state.receptionStep === RECEPTION_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="reception-prev" ${state.receptionStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderBeginOcia() {
  return `
    <section class="screen">
      ${topbar("Beginning OCIA")}
      <p class="kicker">A first conversation is enough</p>
      <h2>You can begin with a parish.</h2>
      <p class="lede">If you are exploring the Catholic faith, the ordinary door is a local parish. These pages show how to find a church, ask for a conversation, and bring your questions. No one should rush your conscience.</p>
      <div class="lead-action">
        <button class="primary" data-go="begin-ocia-walk">Walk through the first steps</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${BEGIN_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.beginQuestion === index ? "selected" : ""}" data-begin-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.beginQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        This companion can help you prepare for the conversation. The priest, catechist, and parish remain the path.
      </div>
      <div class="actions">
        ${catechismLink("initiation-journey", "Open the Catechism on initiation")}
        <button class="secondary" data-go="ocia">See the OCIA periods</button>
        <button class="secondary" data-go="parish-card">Keep a private parish card</button>
        <a class="secondary link-button" href="https://www.usccb.org/mass-times" target="_blank" rel="noreferrer">Find a parish and Mass times</a>
        <a class="secondary link-button" href="https://www.usccb.org/committees/evangelization-catechesis/ocia" target="_blank" rel="noreferrer">Read the USCCB guide to OCIA</a>
        <a class="secondary link-button" href="https://www.usccb.org/find-a-bishop-and-diocese" target="_blank" rel="noreferrer">Find your diocese</a>
      </div>
    </section>
  `;
}

function renderBeginOciaWalk() {
  const step = BEGIN_STEPS[state.beginStep] || BEGIN_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Beginning OCIA")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.beginStep + 1) / BEGIN_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-begin-why">${state.beginWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.beginWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Look for a nearby Catholic church" ? `<a class="secondary link-button" href="https://www.usccb.org/mass-times" target="_blank" rel="noreferrer">Find a parish and Mass times</a>` : ""}
        ${step.title === "Name whether you are baptized" ? `<button class="secondary" data-go="baptism">Walk through Baptism</button>` : ""}
        ${step.title === "Name whether you are baptized" ? `<button class="secondary" data-go="reception">Walk through reception</button>` : ""}
        <button class="primary" data-action="begin-next">${state.beginStep === BEGIN_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="begin-prev" ${state.beginStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderAnointing() {
  return `
    <section class="screen">
      ${topbar("Anointing of the Sick")}
      <p class="kicker">Christ comes to heal and strengthen</p>
      <h2>You can call for the priest in good time.</h2>
      <p class="lede">Anointing of the Sick is the sacrament of healing for those who are seriously ill, facing a serious operation, or growing frail with age. These pages are a gentle guide. The parish can help you call a priest when you are ready.</p>
      <div class="lead-action">
        <button class="primary" data-go="anointing-walk">Walk through Anointing of the Sick</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${ANOINTING_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.anointingQuestion === index ? "selected" : ""}" data-anointing-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.anointingQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        There is no need to wait until a person is at the point of death. A careful judgment about serious illness is enough.
      </div>
      <div class="actions">
        ${catechismLink("anointing", "Open the Catechism on Anointing")}
        <button class="secondary" data-go="confession">Walk through Confession</button>
        <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/anointing-of-the-sick" target="_blank" rel="noreferrer">Read the USCCB guide to Anointing of the Sick</a>
      </div>
    </section>
  `;
}

function renderAnointingWalk() {
  const step = ANOINTING_STEPS[state.anointingStep] || ANOINTING_STEPS[0];
  return `
    <section class="screen">
      ${topbar("Walk through Anointing")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.anointingStep + 1) / ANOINTING_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-anointing-why">${state.anointingWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.anointingWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${step.title === "Pray, and confess if able" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
        ${step.title === "Holy Communion, or Viaticum" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        <button class="primary" data-action="anointing-next">${state.anointingStep === ANOINTING_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="anointing-prev" ${state.anointingStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderRosary() {
  const set = ROSARY_SETS.find((item) => item.id === state.rosarySet) || ROSARY_SETS[0];
  return `
    <section class="screen">
      ${topbar("The Rosary")}
      <p class="kicker">A prayer that meditates on Christ</p>
      <h2>You can learn the Rosary slowly.</h2>
      <p class="lede">The Rosary uses simple repeated prayers while the heart dwells on mysteries in the life of Jesus and Mary. One decade is enough to begin. These pages show the beads, the prayers, and the mysteries.</p>
      <div class="lead-action">
        <button class="primary" data-go="rosary-walk">Walk through the Rosary</button>
      </div>
      <div class="stack" style="margin-top:16px">
        ${ROSARY_QUESTIONS.map((entry, index) => `
          <button class="choice ${state.rosaryQuestion === index ? "selected" : ""}" data-rosary-question="${index}">
            <strong>${entry.title}</strong>
            <span>${state.rosaryQuestion === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      <p class="kicker" style="margin-top:18px">The mysteries</p>
      <div class="chip-row">
        ${ROSARY_SETS.map((item) => `
          <button class="chip ${set.id === item.id ? "active" : ""}" data-rosary-set="${item.id}">${item.title}</button>
        `).join("")}
      </div>
      <article class="step-card" style="margin-top:12px; cursor:default">
        <strong>${set.title} Mysteries</strong>
        <span>Traditionally prayed on ${set.days}</span>
        <p class="soft">${set.mysteries.map((mystery, index) => `${index + 1}. ${mystery}`).join("<br>")}</p>
      </article>
      <div class="actions">
        ${prayerLink("rosary", "Open the Rosary prayer page")}
        ${catechismLink("mary", "Open the Catechism on Mary")}
        <a class="secondary link-button" href="https://www.usccb.org/how-to-pray-the-rosary" target="_blank" rel="noreferrer">Read the USCCB guide to the Rosary</a>
        <a class="secondary link-button" href="https://www.usccb.org/prayers/prayers-rosary" target="_blank" rel="noreferrer">Read the USCCB Rosary prayers</a>
      </div>
    </section>
  `;
}

function renderRosaryWalk() {
  const step = ROSARY_STEPS[state.rosaryStep] || ROSARY_STEPS[0];
  const set = ROSARY_SETS.find((item) => item.id === state.rosarySet) || ROSARY_SETS[0];
  return `
    <section class="screen">
      ${topbar("Walk through the Rosary")}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state.rosaryStep + 1) / ROSARY_STEPS.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      ${step.title === "Choose the mysteries for today" ? `
        <div class="chip-row" style="margin-top:12px">
          ${ROSARY_SETS.map((item) => `
            <button class="chip ${set.id === item.id ? "active" : ""}" data-rosary-set="${item.id}">${item.title}</button>
          `).join("")}
        </div>
        <article class="step-card" style="margin-top:12px; cursor:default">
          <strong>${set.title} Mysteries</strong>
          <span>${set.days}</span>
          <p class="soft">${set.mysteries.map((mystery, index) => `${index + 1}. ${mystery}`).join("<br>")}</p>
        </article>
      ` : ""}
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="toggle-rosary-why">${state.rosaryWhy ? "Hide why" : "Why do we do this?"}</button>
        ${state.rosaryWhy ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        <button class="primary" data-action="rosary-next">${state.rosaryStep === ROSARY_STEPS.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="rosary-prev" ${state.rosaryStep === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderCompanionIntro({ title, kicker, heading, lede, questions, questionKey, dataKey, note, primary, actions }) {
  return `
    <section class="screen">
      ${topbar(title)}
      <p class="kicker">${kicker}</p>
      <h2>${heading}</h2>
      <p class="lede">${lede}</p>
      ${primary ? `<div class="lead-action">${primary}</div>` : ""}
      <div class="stack" style="margin-top:16px">
        ${questions.map((entry, index) => `
          <button class="choice ${state[questionKey] === index ? "selected" : ""}" data-${dataKey}="${index}">
            <strong>${entry.title}</strong>
            <span>${state[questionKey] === index ? entry.body : "Tap to read"}</span>
          </button>
        `).join("")}
      </div>
      ${note ? `<div class="note">${note}</div>` : ""}
      <div class="actions">${actions}</div>
    </section>
  `;
}

function renderCompanionWalk({ title, steps, stepKey, whyKey, whyAction, nextAction, prevAction, extra }) {
  const step = steps[state[stepKey]] || steps[0];
  return `
    <section class="screen">
      ${topbar(title)}
      <p class="kicker">${step.part}</p>
      <div class="progress" aria-hidden="true"><span style="width:${((state[stepKey] + 1) / steps.length) * 100}%"></span></div>
      <h2>${step.title}</h2>
      <p class="lede">${step.body}</p>
      <div class="step-card" style="margin-top:14px; cursor:default">
        <strong>You</strong>
        <span>${step.you}</span>
      </div>
      ${state.teachLittle ? `<div class="why"><strong>Teach me the little things.</strong><p class="soft">${step.little}</p></div>` : ""}
      <div class="why">
        <button data-action="${whyAction}">${state[whyKey] ? "Hide why" : "Why do we do this?"}</button>
        ${state[whyKey] ? `<p class="soft">${step.why}</p>` : ""}
      </div>
      <div class="parish"><strong>At Your Parish…</strong><br>${step.parish}</div>
      <div class="actions">
        ${prayerLink(step.prayer, "Open this prayer")}
        ${catechismLink(step.ccc, "Take me deeper in the Catechism")}
        ${extra ? extra(step) : ""}
        <button class="primary" data-action="${nextAction}">${state[stepKey] === steps.length - 1 ? "Finish this walkthrough" : "Next"}</button>
        <button class="secondary" data-action="${prevAction}" ${state[stepKey] === 0 ? "disabled" : ""}>Previous</button>
      </div>
    </section>
  `;
}

function renderTriduum() {
  return `
    <section class="screen">
      ${topbar("The Easter Triduum")}
      <p class="kicker">The summit of the Church's year</p>
      <h2>Keep the three holy days.</h2>
      <p class="lede">The Easter Triduum begins on the evening of Holy Thursday, reaches its high point at the Easter Vigil, and closes on Easter Sunday. These pages walk through Holy Thursday and Good Friday, then lead to the Vigil.</p>
      <div class="stack" style="margin-top:16px">
        <button class="card" data-go="thursday">
          <strong>Holy Thursday</strong>
          <span>The Mass of the Lord's Supper, the gift of the Eucharist, and the watch of adoration.</span>
        </button>
        <button class="card" data-go="friday">
          <strong>Good Friday</strong>
          <span>The Celebration of the Lord's Passion, the veneration of the Cross, and Holy Communion.</span>
        </button>
        <button class="card" data-go="vigil">
          <strong>The Easter Vigil</strong>
          <span>The holy night of the Resurrection, and often the night of Christian initiation.</span>
        </button>
      </div>
      <div class="actions">
        <a class="secondary link-button" href="https://www.usccb.org/prayer-worship/liturgical-year/triduum" target="_blank" rel="noreferrer">Read the USCCB guide to the Triduum</a>
        ${catechismLink("liturgy", "Open the Catechism on the liturgy")}
      </div>
    </section>
  `;
}

function renderThursday() {
  return renderCompanionIntro({
    title: "Holy Thursday",
    kicker: "The Mass of the Lord's Supper",
    heading: "The Triduum begins in the evening.",
    lede: "Holy Thursday evening begins the Easter Triduum. The Church remembers the Last Supper, the gift of the Eucharist, and the love that serves. These pages are a gentle guide.",
    questions: THURSDAY_QUESTIONS,
    questionKey: "thursdayQuestion",
    dataKey: "thursday-question",
    note: "After Mass, the faithful are invited to spend time in adoration before the Blessed Sacrament.",
    primary: `<button class="primary" data-go="thursday-walk">Walk through Holy Thursday</button>`,
    actions: `
      <button class="secondary" data-go="adoration">Walk through Adoration</button>
      <button class="secondary" data-go="friday">Walk through Good Friday</button>
      <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/triduum/roman-missal-and-the-evening-mass-of-the-lords-supper" target="_blank" rel="noreferrer">Read the USCCB guide to Holy Thursday</a>
    `,
  });
}

function renderThursdayWalk() {
  return renderCompanionWalk({
    title: "Walk through Holy Thursday",
    steps: THURSDAY_STEPS,
    stepKey: "thursdayStep",
    whyKey: "thursdayWhy",
    whyAction: "toggle-thursday-why",
    nextAction: "thursday-next",
    prevAction: "thursday-prev",
    extra: (step) => step.title === "Spend time in adoration" ? `<button class="secondary" data-go="adoration">Walk through Adoration</button>` : "",
  });
}

function renderFriday() {
  return renderCompanionIntro({
    title: "Good Friday",
    kicker: "The Celebration of the Lord's Passion",
    heading: "The Church stands at the Cross.",
    lede: "Good Friday is the day of the Passion and death of Jesus. There is no Mass. The liturgy is the word, the veneration of the Cross, and Holy Communion from the Eucharist reserved on Holy Thursday.",
    questions: FRIDAY_QUESTIONS,
    questionKey: "fridayQuestion",
    dataKey: "friday-question",
    note: "Good Friday is a day of fasting and abstinence for Catholics. Your parish can explain the practical details.",
    primary: `<button class="primary" data-go="friday-walk">Walk through Good Friday</button>`,
    actions: `
      <button class="secondary" data-go="stations">Walk the Stations of the Cross</button>
      <button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>
      <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/triduum/roman-missal-and-the-good-friday-liturgy" target="_blank" rel="noreferrer">Read the USCCB guide to Good Friday</a>
    `,
  });
}

function renderFridayWalk() {
  return renderCompanionWalk({
    title: "Walk through Good Friday",
    steps: FRIDAY_STEPS,
    stepKey: "fridayStep",
    whyKey: "fridayWhy",
    whyAction: "toggle-friday-why",
    nextAction: "friday-next",
    prevAction: "friday-prev",
    extra: (step) => {
      if (step.title === "Keep the day of the Cross") return `<button class="secondary" data-go="stations">Walk the Stations of the Cross</button>`;
      if (step.title === "Wait for the holy night") return `<button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>`;
      return "";
    },
  });
}

function renderAdoration() {
  return renderCompanionIntro({
    title: "Eucharistic Adoration",
    kicker: "Christ present in the Eucharist",
    heading: "You can make a quiet visit.",
    lede: "Adoration is prayer before Jesus in the Blessed Sacrament. You may visit the tabernacle, or come when the Host is exposed. A short visit kept with love is already a gift.",
    questions: ADORATION_QUESTIONS,
    questionKey: "adorationQuestion",
    dataKey: "adoration-question",
    note: "Sunday Mass remains the source. Adoration continues the worship of the Eucharist outside Mass.",
    primary: `<button class="primary" data-go="adoration-walk">Walk through Adoration</button>`,
    actions: `
      ${prayerLink("anima-christi", "Learn the Anima Christi")}
      ${catechismLink("eucharist", "Open the Catechism on the Eucharist")}
      <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/prayers-and-devotions/eucharistic-devotion" target="_blank" rel="noreferrer">Read the USCCB guide to Eucharistic devotion</a>
    `,
  });
}

function renderAdorationWalk() {
  return renderCompanionWalk({
    title: "Walk through Adoration",
    steps: ADORATION_STEPS,
    stepKey: "adorationStep",
    whyKey: "adorationWhy",
    whyAction: "toggle-adoration-why",
    nextAction: "adoration-next",
    prevAction: "adoration-prev",
    extra: (step) => step.title === "Listen, and read if you wish" ? `<button class="secondary" data-go="scripture">Learn a first path through Scripture</button>` : "",
  });
}

function renderStations() {
  return renderCompanionIntro({
    title: "Stations of the Cross",
    kicker: "The Way of the Cross",
    heading: "You can walk with Jesus to the Cross.",
    lede: "The Stations of the Cross follow Jesus from his condemnation to his burial. Most churches have fourteen stations. You may pray them with a parish, or quietly on your own.",
    questions: STATIONS_QUESTIONS,
    questionKey: "stationsQuestion",
    dataKey: "stations-question",
    note: "Many parishes pray the Stations on Fridays in Lent, and on Good Friday.",
    primary: `<button class="primary" data-go="stations-walk">Walk through the Stations</button>`,
    actions: `
      <button class="secondary" data-go="friday">Walk through Good Friday</button>
      <a class="secondary link-button" href="https://www.usccb.org/prayer-worship/prayers-devotions/stations" target="_blank" rel="noreferrer">Read the USCCB guide to the Stations</a>
      <a class="secondary link-button" href="https://www.usccb.org/prayers/scriptural-stations-cross" target="_blank" rel="noreferrer">See the USCCB scriptural Stations</a>
    `,
  });
}

function renderStationsWalk() {
  return renderCompanionWalk({
    title: "Walk the Stations of the Cross",
    steps: STATIONS_STEPS,
    stepKey: "stationsStep",
    whyKey: "stationsWhy",
    whyAction: "toggle-stations-why",
    nextAction: "stations-next",
    prevAction: "stations-prev",
  });
}

function renderMarriage() {
  return renderCompanionIntro({
    title: "Marriage",
    kicker: "A covenant of the whole of life",
    heading: "You can prepare with the Church.",
    lede: "Christian marriage is a lifelong covenant between a man and a woman. Between baptized persons, Christ has raised this covenant to a sacrament. These pages are a beginner guide. The parish remains the path for preparation.",
    questions: MARRIAGE_QUESTIONS,
    questionKey: "marriageQuestion",
    dataKey: "marriage-question",
    note: "Speak with the parish early. Preparation takes time, and hard questions belong with a priest or deacon.",
    primary: `<button class="primary" data-go="marriage-walk">Walk through Marriage</button>`,
    actions: `
      ${catechismLink("marriage", "Open the Catechism on Marriage")}
      <a class="secondary link-button" href="https://www.usccb.org/prayer-and-worship/sacraments-and-sacramentals/matrimony" target="_blank" rel="noreferrer">Read the USCCB guide to Matrimony</a>
    `,
  });
}

function renderMarriageWalk() {
  return renderCompanionWalk({
    title: "Walk through Marriage",
    steps: MARRIAGE_STEPS,
    stepKey: "marriageStep",
    whyKey: "marriageWhy",
    whyAction: "toggle-marriage-why",
    nextAction: "marriage-next",
    prevAction: "marriage-prev",
  });
}

function renderScripture() {
  return renderCompanionIntro({
    title: "Reading Scripture",
    kicker: "God speaks, and the Church listens",
    heading: "You can begin with the Gospel.",
    lede: "Catholics read Scripture as God's word, in the Church. A first path is simple: begin with the Gospel, read slowly, pray, and return to the readings at Mass.",
    questions: SCRIPTURE_QUESTIONS,
    questionKey: "scriptureQuestion",
    dataKey: "scripture-question",
    note: "If a passage is hard, keep the question and bring it to a catechist or priest.",
    primary: `<button class="primary" data-go="scripture-walk">Walk through a first reading</button>`,
    actions: `
      ${catechismLink("scripture", "Open the Catechism on Scripture")}
      <button class="secondary" data-go="mass">Follow the readings at Mass</button>
      <a class="secondary link-button" href="https://bible.usccb.org/daily-bible-reading" target="_blank" rel="noreferrer">Read today's readings on the USCCB site</a>
    `,
  });
}

function renderScriptureWalk() {
  return renderCompanionWalk({
    title: "A first path through Scripture",
    steps: SCRIPTURE_STEPS,
    stepKey: "scriptureStep",
    whyKey: "scriptureWhy",
    whyAction: "toggle-scripture-why",
    nextAction: "scripture-next",
    prevAction: "scripture-prev",
    extra: (step) => step.title === "Return to the readings at Mass" ? `<button class="secondary" data-go="mass">Follow along at Mass</button>` : "",
  });
}

function renderRhythm() {
  const open = RHYTHM.find((item) => item.id === state.rhythmOpen);
  return `
    <section class="screen">
      ${topbar("The Rhythm of Faith")}
      <p class="kicker">A first week, not a lifetime all at once</p>
      <h2>Learn the rhythm slowly.</h2>
      <p class="lede">Each practice can be learned, prayed, and added only when you are ready.</p>
      <div class="stack" style="margin-top:16px">
        ${RHYTHM.map((item) => `
          <button class="card" data-rhythm="${item.id}">
            <strong>${item.title}</strong>
            <span>${item.when}${state.rhythmDone[item.id] ? " · Added to my rhythm" : ""}</span>
          </button>
        `).join("")}
      </div>
      ${open ? `
        <article class="step-card" style="margin-top:14px; cursor:default">
          <strong>${open.title}</strong>
          <span>${open.why}</span>
          <p class="soft">${open.how}</p>
          <div class="actions">
            ${prayerLink(open.prayer, `Open ${PRAYERS.find((item) => item.id === open.prayer)?.title || "this prayer"}`)}
            ${open.id === "examen" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
            ${catechismLink("prayer")}
            <button class="primary" data-action="add-rhythm">${state.rhythmDone[open.id] ? "Kept in my rhythm" : "Add to my rhythm"}</button>
          </div>
        </article>
      ` : ""}
      <div class="actions">
        <button class="secondary" data-go="prayers">See the common prayers</button>
      </div>
    </section>
  `;
}

function renderPrayers() {
  const group = PRAYER_GROUPS.find((item) => item.id === state.prayerGroup) || PRAYER_GROUPS[0];
  const prayers = PRAYERS.filter((item) => item.group === group.id);
  return `
    <section class="screen">
      ${topbar("Common prayers")}
      <p class="kicker">Learn them slowly</p>
      <h2>The common prayers of the Church.</h2>
      <p class="lede">You do not have to memorize everything at once. Open one prayer, read it, practice it quietly, and pray it when you are ready.</p>
      <div class="chip-row">
        ${PRAYER_GROUPS.map((item) => `
          <button class="chip ${group.id === item.id ? "active" : ""}" data-prayer-group="${item.id}">${item.title}</button>
        `).join("")}
      </div>
      <p class="soft">${group.detail}</p>
      <div class="stack" style="margin-top:12px">
        ${prayers.map((item) => `
          <button class="card" data-prayer="${item.id}">
            <strong>${item.title}</strong>
            <span>${item.when}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        These traditional prayers follow the Catholic Answers list of common Catholic prayers. Your parish, sponsor, or catechist can help if the wording at Mass sounds a little different.
        <p><a href="https://www.catholic.com/tract/common-catholic-prayers" target="_blank" rel="noreferrer">Read the Catholic Answers prayer list</a></p>
        <p><a href="https://www.usccb.org/prayer-and-worship/prayers-and-devotions/prayers/basic-prayers" target="_blank" rel="noreferrer">See the USCCB basic prayers</a></p>
      </div>
    </section>
  `;
}

function renderPrayer() {
  const prayer = PRAYERS.find((item) => item.id === state.prayerOpen) || PRAYERS[0];
  const group = PRAYER_GROUPS.find((item) => item.id === prayer.group);
  return `
    <section class="screen">
      ${topbar("Common prayers")}
      <p class="kicker">${group ? group.title : "A prayer to learn"}</p>
      <h2>${prayer.title}</h2>
      <p class="cite">${prayer.when}</p>
      <p class="lede">${prayer.why}</p>
      <div class="prayer-text">${escapeHtml(prayer.text)}</div>
      <div class="why">
        <strong>How to pray it</strong>
        <p class="soft">${prayer.how}</p>
      </div>
      <div class="lead-action">
        <button class="primary" data-action="start-practice">Practice this prayer quietly</button>
      </div>
      ${prayer.parish ? `<div class="parish"><strong>At Your Parish…</strong><br>${prayer.parish}</div>` : ""}
      <div class="actions">
        ${prayer.id === "contrition" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
        ${prayer.id === "anima-christi" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        ${prayer.id === "anima-christi" ? `<button class="secondary" data-go="adoration">Walk through Adoration</button>` : ""}
        ${prayer.id === "rosary" ? `<button class="secondary" data-go="rosary">Walk through the Rosary</button>` : ""}
        ${catechismLink(prayer.ccc, "Take me deeper in the Catechism")}
        <a class="secondary link-button" href="${prayer.official}" target="_blank" rel="noreferrer">${prayer.official.includes("catholic.com") ? "Read this prayer on Catholic Answers" : "Read this prayer on the official site"}</a>
        <button class="secondary" data-go="prayers">Back to the prayer list</button>
      </div>
    </section>
  `;
}

function renderOcia() {
  const period = OCIA_PERIODS.find((item) => item.id === state.ociaPeriod) || OCIA_PERIODS[0];
  const topics = topicsForOciaPeriod(period.id);
  const roleNote = state.ociaRole === "candidate" ? period.candidate : period.catechumen;
  return `
    <section class="screen">
      ${topbar("OCIA and the Catechism")}
      <p class="kicker">Formation aided by the Catechism</p>
      <h2>Walk the OCIA path with the CCC.</h2>
      <p class="lede">U.S. norms ask that catechumens be formed in Scripture, doctrine, and the moral life, with the Catechism as a companion text. This page lines those readings up with each OCIA period.</p>
      <div class="chip-row">
        <button class="chip ${state.ociaRole === "catechumen" ? "active" : ""}" data-ocia-role="catechumen">Catechumen</button>
        <button class="chip ${state.ociaRole === "candidate" ? "active" : ""}" data-ocia-role="candidate">Candidate</button>
      </div>
      <div class="period-list">
        ${OCIA_PERIODS.map((item, index) => `
          <button class="choice ${state.ociaPeriod === item.id ? "selected" : ""}" data-ocia-period="${item.id}">
            <strong>${index + 1}. ${item.title}</strong>
            <span>${item.official}</span>
          </button>
        `).join("")}
      </div>
      <article class="step-card" style="margin-top:14px; cursor:default">
        <strong>${period.title}</strong>
        <span>${period.rite}</span>
        <p class="soft">${period.detail}</p>
        <p class="soft">${roleNote}</p>
      </article>
      ${period.id === "inquiry" ? `
        <div class="actions">
          <button class="secondary" data-go="begin-ocia">Learn how to begin with a parish</button>
        </div>
      ` : ""}
      ${period.id === "catechumenate" || period.id === "mystagogy" ? `
        <div class="actions">
          ${period.id === "catechumenate" ? `<button class="secondary" data-go="fathers">Read how the early Christians recognized the Church</button>` : ""}
          <button class="secondary" data-go="scripture">Learn a first path through Scripture</button>
        </div>
      ` : ""}
      ${period.id === "initiation" || period.id === "mystagogy" ? `
        <div class="actions">
          <button class="secondary" data-go="reception">Walk through reception into full communion</button>
        </div>
      ` : ""}
      ${period.id === "purification" || period.id === "initiation" || period.id === "mystagogy" ? `
        <div class="actions">
          <button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>
          <button class="secondary" data-go="baptism">Walk through Baptism</button>
          <button class="secondary" data-go="confirmation">Walk through Confirmation</button>
          <button class="secondary" data-go="communion">Walk through Holy Communion</button>
          ${period.id === "purification" ? `<button class="secondary" data-go="stations">Walk the Stations of the Cross</button>` : ""}
          ${period.id === "purification" || period.id === "initiation" ? `<button class="secondary" data-go="triduum">Walk through the Triduum</button>` : ""}
        </div>
      ` : ""}
      <p class="kicker" style="margin-top:18px">Catechism for this period</p>
      <div class="stack">
        ${topics.map((topic) => `
          <button class="card" data-ccc="${topic.id}">
            <strong>${topic.title}</strong>
            <span>${topic.cite}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        This is a companion reading plan. Your catechist and the liturgical rites remain the path. Baptized candidates keep the Baptism they already received.
      </div>
    </section>
  `;
}

function renderCatechism() {
  const topics = filteredCatechismTopics();
  return `
    <section class="screen">
      ${topbar("The Catechism")}
      <p class="kicker">What the Church teaches</p>
      <h2>A companion to the Catechism.</h2>
      <p class="lede">These pages explain the Catechism in plain language for beginners. The numbered citations point to the Church's own text.</p>
      <label class="search-label" for="catechism-search">Search the Catechism companion</label>
      <input id="catechism-search" class="search" data-catechism-search type="search" value="${state.catechismQuery.replace(/"/g, "&quot;")}" placeholder="Try Eucharist, Baptism, prayer, or 1376" />
      <div class="chip-row">
        <button class="chip ${state.catechismView === "pillars" ? "active" : ""}" data-catechism-view="pillars">Four pillars</button>
        <button class="chip ${state.catechismView === "ocia" ? "active" : ""}" data-catechism-view="ocia">OCIA periods</button>
      </div>
      ${state.catechismView === "pillars" ? `
      <div class="chip-row">
        <button class="chip ${state.catechismPillar === "all" ? "active" : ""}" data-pillar="all">All</button>
        ${CATECHISM_PILLARS.map((pillar) => `
          <button class="chip ${state.catechismPillar === pillar.id ? "active" : ""}" data-pillar="${pillar.id}">${pillar.short}</button>
        `).join("")}
      </div>
      ${state.catechismPillar !== "all" ? `<p class="soft">${CATECHISM_PILLARS.find((pillar) => pillar.id === state.catechismPillar)?.detail || ""}</p>` : ""}
      ` : `
      <div class="chip-row">
        ${OCIA_PERIODS.map((period) => `
          <button class="chip ${state.ociaPeriod === period.id ? "active" : ""}" data-ocia-period="${period.id}">${period.title}</button>
        `).join("")}
      </div>
      <p class="soft">${OCIA_PERIODS.find((period) => period.id === state.ociaPeriod)?.detail || ""}</p>
      `}
      <div class="stack" style="margin-top:12px">
        ${topics.map((topic) => `
          <button class="card" data-ccc="${topic.id}">
            <strong>${topic.title}</strong>
            <span>${topic.cite} · ${topic.summary}</span>
          </button>
        `).join("") || `<p class="soft">No matching topic yet. Try another word, or open the official Catechism.</p>`}
      </div>
      <div class="note">
        The full Catechism is published by the Holy See. This companion does not replace that text, your catechist, or your parish.
        <p><a href="https://www.vatican.va/archive/ENG0015/_INDEX.HTM" target="_blank" rel="noreferrer">Read the official Catechism</a></p>
      </div>
    </section>
  `;
}

function renderCatechismTopic() {
  const topic = CATECHISM_TOPICS.find((item) => item.id === state.catechismTopic) || CATECHISM_TOPICS[0];
  const pillar = CATECHISM_PILLARS.find((item) => item.id === topic.pillar);
  return `
    <section class="screen">
      ${topbar("Catechism")}
      <p class="kicker">${pillar ? pillar.title : "How to begin"}</p>
      <h2>${topic.title}</h2>
      <p class="cite">${topic.cite}</p>
      <p class="lede">${topic.summary}</p>
      <div class="why">
        <strong>For a beginner</strong>
        <p class="soft">${topic.beginner}</p>
      </div>
      <div class="note">
        <strong>Where this sits in OCIA</strong>
        <p>${topicOciaPeriods(topic.id).map((id) => OCIA_PERIODS.find((period) => period.id === id)?.title).filter(Boolean).join(" · ") || "This topic supports the whole journey."}</p>
      </div>
      <div class="note">
        These explanations are a guide for first steps. For the Church's exact teaching, read the cited paragraphs in the official Catechism.
      </div>
      <div class="actions">
        ${topic.id === "church" ? `<button class="secondary" data-go="fathers">Read the early Church Fathers</button>` : ""}
        ${topic.id === "penance" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
        ${topic.id === "eucharist" ? `<button class="secondary" data-go="communion">Walk through Holy Communion</button>` : ""}
        ${topic.id === "baptism" ? `<button class="secondary" data-go="baptism">Walk through Baptism</button>` : ""}
        ${topic.id === "confirmation" ? `<button class="secondary" data-go="confirmation">Walk through Confirmation</button>` : ""}
        ${topic.id === "initiation-journey" || topic.id === "liturgy" ? `<button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>` : ""}
        ${topic.id === "initiation-journey" ? `<button class="secondary" data-go="reception">Walk through reception into full communion</button>` : ""}
        ${topic.id === "initiation-journey" ? `<button class="secondary" data-go="begin-ocia">Learn how to begin OCIA</button>` : ""}
        ${topic.id === "anointing" ? `<button class="secondary" data-go="anointing">Walk through Anointing of the Sick</button>` : ""}
        ${topic.id === "mary" ? `<button class="secondary" data-go="rosary">Walk through the Rosary</button>` : ""}
        ${topic.id === "scripture" ? `<button class="secondary" data-go="scripture">Learn a first path through Scripture</button>` : ""}
        ${topic.id === "eucharist" ? `<button class="secondary" data-go="adoration">Walk through Adoration</button>` : ""}
        ${topic.id === "liturgy" ? `<button class="secondary" data-go="triduum">Walk through the Triduum</button>` : ""}
        ${topic.id === "jesus" ? `<button class="secondary" data-go="stations">Walk the Stations of the Cross</button>` : ""}
        ${topic.id === "marriage" ? `<button class="secondary" data-go="marriage">Walk through Marriage</button>` : ""}
        <a class="primary link-button" href="${topic.official}" target="_blank" rel="noreferrer">Read the official paragraphs</a>
        <button class="secondary" data-go="ocia">See this in the OCIA path</button>
        <button class="secondary" data-go="catechism">Back to the Catechism list</button>
      </div>
    </section>
  `;
}

function renderFathers() {
  return `
    <section class="screen">
      ${topbar("The early Church Fathers")}
      <p class="kicker">Take me deeper</p>
      <h2>How the early Christians recognized the Church.</h2>
      <p class="lede">These short readings are for when you are ready to ask why Catholics believe the Church is one, holy, catholic, and apostolic. Begin with the first page, then open any Father.</p>
      <div class="stack" style="margin-top:16px">
        ${FATHERS.map((item) => `
          <button class="card" data-father="${item.id}">
            <strong>${item.title}</strong>
            <span>${item.writer}</span>
          </button>
        `).join("")}
      </div>
      <div class="note">
        The quotations use public-domain English translations of the Ante-Nicene Fathers. They are witnesses to the early Church, and they sit beside Scripture, the Catechism, and the living teaching of the Church.
      </div>
    </section>
  `;
}

function renderFather() {
  const father = FATHERS.find((item) => item.id === state.fatherOpen) || FATHERS[0];
  return `
    <section class="screen">
      ${topbar("The early Church Fathers")}
      <p class="kicker">${father.writer}</p>
      <h2>${father.title}</h2>
      <p class="cite">${father.when}</p>
      <p class="lede">${father.why}</p>
      <div class="prayer-text">${father.quote}</div>
      <p class="soft" style="margin-top:8px">${father.cite}</p>
      <div class="why">
        <strong>For a beginner</strong>
        <p class="soft">${father.beginner}</p>
      </div>
      <div class="actions">
        ${catechismLink("church", "Open the Catechism on the Church")}
        <a class="secondary link-button" href="${father.official}" target="_blank" rel="noreferrer">Read the full public-domain text</a>
        <button class="secondary" data-go="fathers">Back to the Fathers list</button>
      </div>
    </section>
  `;
}

function renderLanguage() {
  const query = (state.termQuery || "").trim().toLowerCase();
  const terms = TERMS.filter((item) => {
    if (!query) return true;
    return [item.word, item.say, item.meaning, item.where].join(" ").toLowerCase().includes(query);
  });
  const open = terms.find((item) => item.id === state.termOpen) || TERMS.find((item) => item.id === state.termOpen);
  return `
    <section class="screen">
      ${topbar("Language of the Church")}
      <p class="kicker">Never assume the vocabulary</p>
      <h2>Words you will hear.</h2>
      <p class="lede">Tap a word for a plain-English meaning and where you will meet it.</p>
      <label class="search-label" for="term-search">Search these words</label>
      <input id="term-search" class="search" data-term-search type="search" value="${escapeHtml(state.termQuery)}" placeholder="Try genuflect, Gloria, or lector" />
      <div class="term-list" style="margin-top:16px">
        ${terms.map((item) => `
          <button class="term" data-term="${item.id}">
            <strong>${item.word}</strong>
            <span>${item.say}</span>
          </button>
        `).join("") || `<p class="soft">No word matches that search yet. Try a shorter word.</p>`}
      </div>
      ${open ? `
        <article class="note">
          <strong>${open.word}</strong> · ${open.say}
          <p>${open.meaning}</p>
          <p>${open.where}</p>
          ${catechismLink(open.ccc)}
        </article>
      ` : ""}
    </section>
  `;
}

function renderChurch() {
  const spot = CHURCH_SPOTS.find((item) => item.id === state.churchSpot) || CHURCH_SPOTS[0];
  return `
    <section class="screen">
      ${topbar("My Local Parish")}
      <p class="kicker">A modest church, not a cathedral</p>
      <h2>Come inside. Take your time.</h2>
      <p class="lede">This is closer to an ordinary parish than a European basilica. The same Christ is present in both.</p>
      <div class="church">
        ${churchArt()}
        ${CHURCH_SPOTS.map((item) => `
          <button class="hotspot" style="top:${item.top}; left:${item.left}" data-spot="${item.id}" aria-label="${item.title}">${item.label}</button>
        `).join("")}
      </div>
      <article class="step-card" style="cursor:default">
        <strong>${spot.title}</strong>
        <span>${spot.body}</span>
      </article>
      <div class="actions">
        ${catechismLink(spot.ccc)}
        ${spot.id === "font" ? `<button class="secondary" data-go="baptism">Walk through Baptism</button>` : ""}
        ${spot.id === "font" ? `<button class="secondary" data-go="vigil">Walk through the Easter Vigil</button>` : ""}
        ${spot.id === "tabernacle" ? `<button class="secondary" data-go="adoration">Walk through Adoration</button>` : ""}
        ${spot.id === "confessional" ? `<button class="secondary" data-go="confession">Walk through Confession</button>` : ""}
        ${spot.id === "holy-water" ? `<button class="secondary" data-go="mass">Follow along at Mass</button>` : ""}
        <button class="primary" data-go="first-mass">Prepare for Mass</button>
      </div>
    </section>
  `;
}

function renderJournal() {
  return `
    <section class="screen">
      ${topbar("My Journal")}
      <p class="kicker">Private to this device</p>
      <h2>What stayed with you?</h2>
      <p class="lede">Write freely. This prototype keeps the note in your browser only.</p>
      <textarea class="journal" data-journal placeholder="A question, a prayer, or a moment from Mass...">${state.journal}</textarea>
      <div class="actions">
        <button class="primary" data-action="save-journal">Save this note</button>
      </div>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="screen">
      ${topbar("Settings")}
      <p class="kicker">Made for real bodies and real beginners</p>
      <h2>A few gentle helps.</h2>
      <div class="note">
        ${state.journey ? journeyLabel() : "No journey place is chosen yet."}
      </div>
      <div class="actions" style="margin-top:12px">
        ${state.journey ? `<button class="secondary" data-go="path">See my path</button>` : ""}
        <button class="secondary" data-go="journey">Change where I am on the journey</button>
      </div>
      <label class="toggle">
        <span>Teach me the little things</span>
        <input type="checkbox" data-setting="teachLittle" ${state.teachLittle ? "checked" : ""} />
      </label>
      <label class="toggle">
        <span>Remind me to stand or kneel as able</span>
        <input type="checkbox" data-setting="mobilityAsAble" ${state.mobilityAsAble ? "checked" : ""} />
      </label>
      <label class="toggle">
        <span>Use larger type</span>
        <input type="checkbox" data-setting="largeType" ${state.largeType ? "checked" : ""} />
      </label>
      <div class="actions">
        <button class="secondary" data-go="parish-card">Open my parish card</button>
        <button class="secondary" data-go="pew">Open the Sunday pew card</button>
      </div>
      <div class="actions">
        <button class="secondary" data-action="reset">Start this prototype over</button>
      </div>
      <p class="footer-note">This first version is a companion for learning. It does not replace your parish, sponsor, or catechist.</p>
    </section>
  `;
}

function renderPew() {
  return `
    <section class="screen">
      ${topbar("Sunday pew card")}
      <p class="kicker">For the parking lot and the pew</p>
      <h2>Where we are, and what I do.</h2>
      <p class="lede">This is a short card for Sunday. Tap a moment to open the fuller walkthrough. If you miss a response, stay peaceful. Listening is also a way of taking part.</p>
      <div class="pew-list">
        ${MASS_STEPS.map((step, index) => {
          const posture = state.mobilityAsAble ? step.posture : step.posture.replace(" as able", "");
          return `
            <button class="pew-step" data-pew-step="${index}">
              <strong>${index + 1}. ${escapeHtml(step.title)}</strong>
              <span>${escapeHtml(posture)} · ${escapeHtml(step.you)}</span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="note">
        Your parish missalette or screen remains the guide for the exact wording of the day. This card is a gentle companion, not a replacement for the parish book.
      </div>
      <div class="actions">
        <button class="primary" data-go="mass">Practice the fuller walkthrough</button>
        <button class="secondary" data-go="first-mass">Prepare for a first Mass</button>
        <a class="secondary link-button" href="https://bible.usccb.org/daily-bible-reading" target="_blank" rel="noreferrer">Read today's readings on the USCCB site</a>
      </div>
    </section>
  `;
}

function renderParishCard() {
  const card = state.parishCard || defaultState().parishCard;
  return `
    <section class="screen">
      ${topbar("My parish card")}
      <p class="kicker">Private to this device</p>
      <h2>Keep what the parish may ask.</h2>
      <p class="lede">Write only what helps you. This card stays in your browser. It is not sent to the parish.</p>
      <label class="field-label" for="parish-name">Parish name</label>
      <input id="parish-name" class="field" data-parish="name" value="${escapeHtml(card.name)}" placeholder="St. Mary" />
      <label class="field-label" for="parish-mass">Sunday Mass time</label>
      <input id="parish-mass" class="field" data-parish="massTime" value="${escapeHtml(card.massTime)}" placeholder="9:00 a.m." />
      <label class="field-label" for="parish-confession">Confession time, if you know it</label>
      <input id="parish-confession" class="field" data-parish="confessionTime" value="${escapeHtml(card.confessionTime)}" placeholder="Saturday, 3:30 p.m." />
      <label class="field-label" for="parish-communion">If I am not receiving Communion</label>
      <select id="parish-communion" class="field" data-parish="communionCustom">
        <option value="unsure" ${card.communionCustom === "unsure" ? "selected" : ""}>I am not sure yet</option>
        <option value="pew" ${card.communionCustom === "pew" ? "selected" : ""}>I will remain in the pew and pray</option>
        <option value="blessing" ${card.communionCustom === "blessing" ? "selected" : ""}>I may go forward for a blessing, if that is the custom</option>
      </select>
      <label class="field-label" for="parish-baptized">Have I been baptized?</label>
      <select id="parish-baptized" class="field" data-parish="baptized">
        <option value="" ${!card.baptized ? "selected" : ""}>I am still sorting this out</option>
        <option value="yes" ${card.baptized === "yes" ? "selected" : ""}>Yes, I have been baptized</option>
        <option value="no" ${card.baptized === "no" ? "selected" : ""}>No, I have not been baptized</option>
      </select>
      <label class="field-label" for="parish-sponsor">Sponsor, if I have one</label>
      <input id="parish-sponsor" class="field" data-parish="sponsor" value="${escapeHtml(card.sponsor)}" placeholder="A name, or leave this blank" />
      <label class="field-label" for="parish-rite">Next rite or conversation</label>
      <input id="parish-rite" class="field" data-parish="nextRite" value="${escapeHtml(card.nextRite)}" placeholder="OCIA gathering, Rite of Acceptance..." />
      <label class="field-label" for="parish-date">Date of that next step</label>
      <input id="parish-date" class="field" data-parish="nextDate" value="${escapeHtml(card.nextDate)}" placeholder="A date, or leave this blank" />
      <label class="field-label" for="parish-notes">A private note</label>
      <textarea id="parish-notes" class="journal" data-parish="notes" placeholder="A question for the priest, or a detail I do not want to forget.">${escapeHtml(card.notes)}</textarea>
      ${state.parishSaved ? `<div class="note">Saved on this device.</div>` : ""}
      <div class="actions">
        <button class="primary" data-action="save-parish-card">Save this card</button>
        <a class="secondary link-button" href="https://www.usccb.org/mass-times" target="_blank" rel="noreferrer">Find a parish and Mass times</a>
        <button class="secondary" data-go="begin-ocia">Learn how to begin OCIA</button>
      </div>
    </section>
  `;
}

function renderPractice() {
  const prayer = PRAYERS.find((item) => item.id === state.prayerOpen) || PRAYERS[0];
  const labels = ["Read it slowly", "Fill the missing words", "Use the first letters", "Pray it without the phone"];
  return `
    <section class="screen">
      ${topbar("Practice a prayer")}
      <p class="kicker">Quiet practice, no score</p>
      <h2>${escapeHtml(prayer.title)}</h2>
      <p class="lede">${labels[state.practiceStep] || labels[0]}. Nobody hears you get it wrong.</p>
      ${practiceMarkup(prayer)}
      <div class="actions">
        ${state.practiceStep < 3 ? `<button class="primary" data-action="practice-next">Continue</button>` : `<button class="primary" data-action="practice-done">I prayed it as I could</button>`}
        ${state.practiceStep > 0 ? `<button class="secondary" data-action="practice-prev">Go back a step</button>` : ""}
        <button class="secondary" data-go="prayer">Return to the prayer</button>
      </div>
    </section>
  `;
}

function render() {
  const app = document.getElementById("app");
  const screens = {
    welcome: renderWelcome,
    journey: renderJourney,
    path: renderPath,
    home: renderHome,
    explore: renderExplore,
    "explore-group": renderExploreGroup,
    me: renderMe,
    "first-mass": renderFirstMass,
    mass: renderMass,
    confession: renderConfession,
    "confession-walk": renderConfessionWalk,
    communion: renderCommunion,
    "communion-walk": renderCommunionWalk,
    baptism: renderBaptism,
    "baptism-walk": renderBaptismWalk,
    confirmation: renderConfirmation,
    "confirmation-walk": renderConfirmationWalk,
    vigil: renderVigil,
    "vigil-walk": renderVigilWalk,
    reception: renderReception,
    "reception-walk": renderReceptionWalk,
    "begin-ocia": renderBeginOcia,
    "begin-ocia-walk": renderBeginOciaWalk,
    anointing: renderAnointing,
    "anointing-walk": renderAnointingWalk,
    rosary: renderRosary,
    "rosary-walk": renderRosaryWalk,
    triduum: renderTriduum,
    thursday: renderThursday,
    "thursday-walk": renderThursdayWalk,
    friday: renderFriday,
    "friday-walk": renderFridayWalk,
    adoration: renderAdoration,
    "adoration-walk": renderAdorationWalk,
    stations: renderStations,
    "stations-walk": renderStationsWalk,
    marriage: renderMarriage,
    "marriage-walk": renderMarriageWalk,
    scripture: renderScripture,
    "scripture-walk": renderScriptureWalk,
    rhythm: renderRhythm,
    prayers: renderPrayers,
    prayer: renderPrayer,
    ocia: renderOcia,
    catechism: renderCatechism,
    "catechism-topic": renderCatechismTopic,
    fathers: renderFathers,
    father: renderFather,
    language: renderLanguage,
    church: renderChurch,
    journal: renderJournal,
    settings: renderSettings,
    pew: renderPew,
    "parish-card": renderParishCard,
    practice: renderPractice,
  };
  const showTabs = state.screen !== "welcome" && state.screen !== "journey";
  app.classList.toggle("with-tabs", showTabs);
  app.innerHTML = (screens[state.screen] || renderWelcome)() + (showTabs ? tabBar() : "");
  const screen = app.querySelector(".screen");
  if (screen && (state.screen === "prayer" || state.screen === "practice" || state.screen === "catechism-topic" || state.screen === "father" || state.screen === "pew" || state.screen.endsWith("-walk") || state.screen === "mass")) {
    screen.classList.add("reading");
  }
  pinWalkNav();
  applyDisplayPrefs();
  window.scrollTo(0, 0);
  const scroller = app.querySelector(".screen");
  if (scroller) scroller.scrollTop = 0;
}

document.getElementById("app").addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.action === "begin") return go("journey");
  if (target.dataset.action === "back") return back();
  if (target.dataset.tab) {
    state.history = [];
    state.screen = target.dataset.tab;
    saveState();
    return render();
  }
  if (target.dataset.exploreGroup) {
    state.exploreGroup = target.dataset.exploreGroup;
    return go("explore-group");
  }
  if (target.dataset.action === "skip-journey") {
    state.skippedJourney = true;
    state.journey = null;
    return go("home");
  }
  if (target.dataset.journey) {
    state.journey = target.dataset.journey;
    state.skippedJourney = false;
    state.ociaPeriod = defaultOciaPeriodForJourney(state.journey);
    if (state.journey === "returning" || state.journey === "deepen") state.ociaRole = "candidate";
    else if (state.journey === "curious" || state.journey === "finding" || state.journey === "considering" || state.journey === "ocia" || state.journey === "sacraments") {
      state.ociaRole = "catechumen";
    }
    return go("path");
  }
  if (target.dataset.pathStep != null) return openPathStep(Number(target.dataset.pathStep));
  if (target.dataset.go) {
    if (target.dataset.ociaOpen) state.ociaPeriod = target.dataset.ociaOpen;
    return go(target.dataset.go);
  }
  if (target.dataset.prayerGroup) {
    state.prayerGroup = target.dataset.prayerGroup;
    saveState();
    return render();
  }
  if (target.dataset.prayer) {
    const prayer = PRAYERS.find((item) => item.id === target.dataset.prayer);
    if (prayer) state.prayerGroup = prayer.group;
    state.prayerOpen = target.dataset.prayer;
    return go("prayer");
  }
  if (target.dataset.ociaPeriod) {
    state.ociaPeriod = target.dataset.ociaPeriod;
    saveState();
    return render();
  }
  if (target.dataset.ociaRole) {
    state.ociaRole = target.dataset.ociaRole;
    saveState();
    return render();
  }
  if (target.dataset.catechismView) {
    state.catechismView = target.dataset.catechismView;
    saveState();
    return render();
  }
  if (target.dataset.ccc) {
    state.catechismTopic = target.dataset.ccc;
    return go("catechism-topic");
  }
  if (target.dataset.father) {
    state.fatherOpen = target.dataset.father;
    return go("father");
  }
  if (target.dataset.pillar) {
    state.catechismPillar = target.dataset.pillar;
    saveState();
    return render();
  }
  if (target.dataset.first) {
    state.firstMassOpen = Number(target.dataset.first);
    saveState();
    return render();
  }
  if (target.dataset.confessionQuestion) {
    state.confessionQuestion = Number(target.dataset.confessionQuestion);
    saveState();
    return render();
  }
  if (target.dataset.confessionExam) {
    state.confessionExam = Number(target.dataset.confessionExam);
    return render();
  }
  if (target.dataset.communionQuestion) {
    state.communionQuestion = Number(target.dataset.communionQuestion);
    saveState();
    return render();
  }
  if (target.dataset.baptismQuestion) {
    state.baptismQuestion = Number(target.dataset.baptismQuestion);
    saveState();
    return render();
  }
  if (target.dataset.confirmationQuestion) {
    state.confirmationQuestion = Number(target.dataset.confirmationQuestion);
    saveState();
    return render();
  }
  if (target.dataset.vigilQuestion) {
    state.vigilQuestion = Number(target.dataset.vigilQuestion);
    saveState();
    return render();
  }
  if (target.dataset.receptionQuestion) {
    state.receptionQuestion = Number(target.dataset.receptionQuestion);
    saveState();
    return render();
  }
  if (target.dataset.beginQuestion) {
    state.beginQuestion = Number(target.dataset.beginQuestion);
    saveState();
    return render();
  }
  if (target.dataset.anointingQuestion) {
    state.anointingQuestion = Number(target.dataset.anointingQuestion);
    saveState();
    return render();
  }
  if (target.dataset.rosaryQuestion) {
    state.rosaryQuestion = Number(target.dataset.rosaryQuestion);
    saveState();
    return render();
  }
  if (target.dataset.thursdayQuestion) {
    state.thursdayQuestion = Number(target.dataset.thursdayQuestion);
    saveState();
    return render();
  }
  if (target.dataset.fridayQuestion) {
    state.fridayQuestion = Number(target.dataset.fridayQuestion);
    saveState();
    return render();
  }
  if (target.dataset.adorationQuestion) {
    state.adorationQuestion = Number(target.dataset.adorationQuestion);
    saveState();
    return render();
  }
  if (target.dataset.stationsQuestion) {
    state.stationsQuestion = Number(target.dataset.stationsQuestion);
    saveState();
    return render();
  }
  if (target.dataset.marriageQuestion) {
    state.marriageQuestion = Number(target.dataset.marriageQuestion);
    saveState();
    return render();
  }
  if (target.dataset.scriptureQuestion) {
    state.scriptureQuestion = Number(target.dataset.scriptureQuestion);
    saveState();
    return render();
  }
  if (target.dataset.rosarySet) {
    state.rosarySet = target.dataset.rosarySet;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-why") {
    state.massWhy = !state.massWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "mass-next") {
    if (state.massStep >= MASS_STEPS.length - 1) {
      state.massStep = 0;
      state.massWhy = false;
      return go("home");
    }
    state.massStep += 1;
    state.massWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "mass-prev") {
    state.massStep = Math.max(0, state.massStep - 1);
    state.massWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-confession-why") {
    state.confessionWhy = !state.confessionWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "confession-next") {
    state.confessionExam = null;
    if (state.confessionStep >= CONFESSION_STEPS.length - 1) {
      state.confessionStep = 0;
      state.confessionWhy = false;
      return go("home");
    }
    state.confessionStep += 1;
    state.confessionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "confession-prev") {
    state.confessionExam = null;
    state.confessionStep = Math.max(0, state.confessionStep - 1);
    state.confessionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-communion-why") {
    state.communionWhy = !state.communionWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "communion-next") {
    if (state.communionStep >= COMMUNION_STEPS.length - 1) {
      state.communionStep = 0;
      state.communionWhy = false;
      return go("home");
    }
    state.communionStep += 1;
    state.communionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "communion-prev") {
    state.communionStep = Math.max(0, state.communionStep - 1);
    state.communionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-baptism-why") {
    state.baptismWhy = !state.baptismWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "baptism-next") {
    if (state.baptismStep >= BAPTISM_STEPS.length - 1) {
      state.baptismStep = 0;
      state.baptismWhy = false;
      return go("home");
    }
    state.baptismStep += 1;
    state.baptismWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "baptism-prev") {
    state.baptismStep = Math.max(0, state.baptismStep - 1);
    state.baptismWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-confirmation-why") {
    state.confirmationWhy = !state.confirmationWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "confirmation-next") {
    if (state.confirmationStep >= CONFIRMATION_STEPS.length - 1) {
      state.confirmationStep = 0;
      state.confirmationWhy = false;
      return go("home");
    }
    state.confirmationStep += 1;
    state.confirmationWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "confirmation-prev") {
    state.confirmationStep = Math.max(0, state.confirmationStep - 1);
    state.confirmationWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-vigil-why") {
    state.vigilWhy = !state.vigilWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "vigil-next") {
    if (state.vigilStep >= VIGIL_STEPS.length - 1) {
      state.vigilStep = 0;
      state.vigilWhy = false;
      return go("home");
    }
    state.vigilStep += 1;
    state.vigilWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "vigil-prev") {
    state.vigilStep = Math.max(0, state.vigilStep - 1);
    state.vigilWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-reception-why") {
    state.receptionWhy = !state.receptionWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "reception-next") {
    if (state.receptionStep >= RECEPTION_STEPS.length - 1) {
      state.receptionStep = 0;
      state.receptionWhy = false;
      return go("home");
    }
    state.receptionStep += 1;
    state.receptionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "reception-prev") {
    state.receptionStep = Math.max(0, state.receptionStep - 1);
    state.receptionWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-begin-why") {
    state.beginWhy = !state.beginWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "begin-next") {
    if (state.beginStep >= BEGIN_STEPS.length - 1) {
      state.beginStep = 0;
      state.beginWhy = false;
      return go("home");
    }
    state.beginStep += 1;
    state.beginWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "begin-prev") {
    state.beginStep = Math.max(0, state.beginStep - 1);
    state.beginWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-anointing-why") {
    state.anointingWhy = !state.anointingWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "anointing-next") {
    if (state.anointingStep >= ANOINTING_STEPS.length - 1) {
      state.anointingStep = 0;
      state.anointingWhy = false;
      return go("home");
    }
    state.anointingStep += 1;
    state.anointingWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "anointing-prev") {
    state.anointingStep = Math.max(0, state.anointingStep - 1);
    state.anointingWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-rosary-why") {
    state.rosaryWhy = !state.rosaryWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "rosary-next") {
    if (state.rosaryStep >= ROSARY_STEPS.length - 1) {
      state.rosaryStep = 0;
      state.rosaryWhy = false;
      return go("home");
    }
    state.rosaryStep += 1;
    state.rosaryWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "rosary-prev") {
    state.rosaryStep = Math.max(0, state.rosaryStep - 1);
    state.rosaryWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-thursday-why") {
    state.thursdayWhy = !state.thursdayWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "thursday-next") {
    if (state.thursdayStep >= THURSDAY_STEPS.length - 1) {
      state.thursdayStep = 0;
      state.thursdayWhy = false;
      return go("home");
    }
    state.thursdayStep += 1;
    state.thursdayWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "thursday-prev") {
    state.thursdayStep = Math.max(0, state.thursdayStep - 1);
    state.thursdayWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-friday-why") {
    state.fridayWhy = !state.fridayWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "friday-next") {
    if (state.fridayStep >= FRIDAY_STEPS.length - 1) {
      state.fridayStep = 0;
      state.fridayWhy = false;
      return go("home");
    }
    state.fridayStep += 1;
    state.fridayWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "friday-prev") {
    state.fridayStep = Math.max(0, state.fridayStep - 1);
    state.fridayWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-adoration-why") {
    state.adorationWhy = !state.adorationWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "adoration-next") {
    if (state.adorationStep >= ADORATION_STEPS.length - 1) {
      state.adorationStep = 0;
      state.adorationWhy = false;
      return go("home");
    }
    state.adorationStep += 1;
    state.adorationWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "adoration-prev") {
    state.adorationStep = Math.max(0, state.adorationStep - 1);
    state.adorationWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-stations-why") {
    state.stationsWhy = !state.stationsWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "stations-next") {
    if (state.stationsStep >= STATIONS_STEPS.length - 1) {
      state.stationsStep = 0;
      state.stationsWhy = false;
      return go("home");
    }
    state.stationsStep += 1;
    state.stationsWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "stations-prev") {
    state.stationsStep = Math.max(0, state.stationsStep - 1);
    state.stationsWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-marriage-why") {
    state.marriageWhy = !state.marriageWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "marriage-next") {
    if (state.marriageStep >= MARRIAGE_STEPS.length - 1) {
      state.marriageStep = 0;
      state.marriageWhy = false;
      return go("home");
    }
    state.marriageStep += 1;
    state.marriageWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "marriage-prev") {
    state.marriageStep = Math.max(0, state.marriageStep - 1);
    state.marriageWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "toggle-scripture-why") {
    state.scriptureWhy = !state.scriptureWhy;
    saveState();
    return render();
  }
  if (target.dataset.action === "scripture-next") {
    if (state.scriptureStep >= SCRIPTURE_STEPS.length - 1) {
      state.scriptureStep = 0;
      state.scriptureWhy = false;
      return go("home");
    }
    state.scriptureStep += 1;
    state.scriptureWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.action === "scripture-prev") {
    state.scriptureStep = Math.max(0, state.scriptureStep - 1);
    state.scriptureWhy = false;
    saveState();
    return render();
  }
  if (target.dataset.rhythm) {
    state.rhythmOpen = target.dataset.rhythm;
    saveState();
    return render();
  }
  if (target.dataset.action === "add-rhythm" && state.rhythmOpen) {
    state.rhythmDone[state.rhythmOpen] = true;
    saveState();
    return render();
  }
  if (target.dataset.term) {
    state.termOpen = target.dataset.term;
    saveState();
    return render();
  }
  if (target.dataset.pewStep != null) {
    state.massStep = Number(target.dataset.pewStep);
    state.massWhy = false;
    return go("mass");
  }
  if (target.dataset.action === "start-practice") {
    state.practiceStep = 0;
    state.practiceRevealed = {};
    return go("practice");
  }
  if (target.dataset.action === "practice-next") {
    state.practiceStep = Math.min(3, state.practiceStep + 1);
    state.practiceRevealed = {};
    return render();
  }
  if (target.dataset.action === "practice-prev") {
    state.practiceStep = Math.max(0, state.practiceStep - 1);
    state.practiceRevealed = {};
    return render();
  }
  if (target.dataset.action === "practice-done") {
    state.practiceStep = 0;
    state.practiceRevealed = {};
    return go("prayer");
  }
  if (target.dataset.practiceReveal != null) {
    state.practiceRevealed[target.dataset.practiceReveal] = true;
    return render();
  }
  if (target.dataset.action === "save-parish-card") {
    const card = { ...defaultState().parishCard, ...(state.parishCard || {}) };
    document.querySelectorAll("[data-parish]").forEach((field) => {
      card[field.dataset.parish] = field.value;
    });
    state.parishCard = card;
    state.parishSaved = true;
    saveState();
    return render();
  }
  if (target.dataset.spot) {
    state.churchSpot = target.dataset.spot;
    saveState();
    return render();
  }
  if (target.dataset.action === "save-journal") {
    const field = document.querySelector("[data-journal]");
    state.journal = field ? field.value : "";
    saveState();
    return render();
  }
  if (target.dataset.action === "reset") {
    state = defaultState();
    saveState();
    return render();
  }
});

document.getElementById("app").addEventListener("input", (event) => {
  const field = event.target;
  if (field.matches("[data-parish]")) {
    clearParishSaved();
    return;
  }
  if (field.matches("[data-term-search]")) {
    state.termQuery = field.value;
    const start = field.selectionStart;
    render();
    const next = document.querySelector("[data-term-search]");
    if (next) {
      next.focus();
      next.setSelectionRange(start, start);
    }
    return;
  }
  if (!field.matches("[data-catechism-search]")) return;
  state.catechismQuery = field.value;
  saveState();
  const start = field.selectionStart;
  render();
  const next = document.querySelector("[data-catechism-search]");
  if (next) {
    next.focus();
    next.setSelectionRange(start, start);
  }
});

document.getElementById("app").addEventListener("change", (event) => {
  const input = event.target;
  if (input.matches("[data-parish]")) {
    clearParishSaved();
    return;
  }
  if (input.dataset.setting) {
    state[input.dataset.setting] = input.checked;
    saveState();
    applyDisplayPrefs();
  }
});

if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((registration) => {
    registration.update().catch(() => {});
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    window.location.reload();
  });
}

render();
