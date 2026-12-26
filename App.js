import React, { useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import questions from "./src/data/questions";

const BLUE = "#102C50";
const GOLD = "#F5B942";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedExam, setSelectedExam] = useState("Bihar SI");
  const [selectedSubject, setSelectedSubject] = useState("सभी विषय");
  const [testQuestions, setTestQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const exams = ["Bihar SI", "Bihar Police", "BPSC", "SSC GD", "Railway", "CTET / STET", "Librarian"];
  const subjects = ["सभी विषय", "इतिहास", "भूगोल", "राजव्यवस्था", "सामान्य विज्ञान", "गणित", "रीजनिंग"];

  function startTest(mode) {
    let pool = questions.filter(q => selectedSubject === "सभी विषय" || q.subject === selectedSubject);
    if (!pool.length) pool = questions;
    setTestQuestions(pool.slice(0, Math.min(10, pool.length)));
    setAnswers({});
    setIndex(0);
    setResult(null);
    setScreen("test");
  }
  function choose(option) {
    setAnswers({...answers, [testQuestions[index].id]: option});
  }
  function finish() {
    const correct = testQuestions.filter(q => answers[q.id] === q.answer).length;
    setResult({correct, total: testQuestions.length, wrong: testQuestions.length - correct});
    setScreen("result");
  }
  const q = testQuestions[index];

  return <SafeAreaView style={styles.safe}>
    <StatusBar style="light" />
    <View style={styles.header}>
      <Text style={styles.logo}>🎓 RANKERS HUB</Text>
      <Text style={styles.tag}>YOUR SUCCESS, OUR MISSION</Text>
    </View>
    {screen === "home" && <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.welcome}>नमस्कार विद्यार्थी! 👋</Text>
      <Text style={styles.sub}>अपनी तैयारी को दें एक नई दिशा।</Text>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>आज का लक्ष्य तय करें</Text>
        <Text style={styles.heroText}>Practice • Mock Test • Previous Year</Text>
        <TouchableOpacity style={styles.goldButton} onPress={() => startTest("mock")}><Text style={styles.goldText}>मॉक टेस्ट शुरू करें  →</Text></TouchableOpacity>
      </View>
      <Text style={styles.section}>परीक्षा चुनें</Text>
      <View style={styles.chips}>{exams.map(e => <TouchableOpacity key={e} onPress={() => setSelectedExam(e)} style={[styles.chip, selectedExam===e && styles.chipActive]}><Text style={[styles.chipText, selectedExam===e && styles.chipTextActive]}>{e}</Text></TouchableOpacity>)}</View>
      <Text style={styles.section}>विषय चुनें</Text>
      <View style={styles.chips}>{subjects.map(s => <TouchableOpacity key={s} onPress={() => setSelectedSubject(s)} style={[styles.chip, selectedSubject===s && styles.chipActive]}><Text style={[styles.chipText, selectedSubject===s && styles.chipTextActive]}>{s}</Text></TouchableOpacity>)}</View>
      <Text style={styles.section}>तैयारी के विकल्प</Text>
      <View style={styles.grid}>
        <TouchableOpacity style={styles.tile} onPress={() => startTest("daily")}><Text style={styles.tileIcon}>📝</Text><Text style={styles.tileTitle}>Daily Quiz</Text><Text style={styles.tileSub}>रोज़ाना अभ्यास</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tile} onPress={() => startTest("pyq")}><Text style={styles.tileIcon}>📚</Text><Text style={styles.tileTitle}>Previous Year</Text><Text style={styles.tileSub}>पुराने प्रश्नपत्र</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tile} onPress={() => startTest("subject")}><Text style={styles.tileIcon}>📖</Text><Text style={styles.tileTitle}>Subject Test</Text><Text style={styles.tileSub}>विषयवार टेस्ट</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tile} onPress={() => setScreen("info")}><Text style={styles.tileIcon}>📊</Text><Text style={styles.tileTitle}>My Progress</Text><Text style={styles.tileSub}>प्रदर्शन विवरण</Text></TouchableOpacity>
      </View>
      <Text style={styles.note}>डेमो संस्करण: अभी नमूना प्रश्न जोड़े गए हैं। वास्तविक PYQ, लॉगिन, रैंकिंग और पेमेंट जोड़ने के लिए बैकएंड व सत्यापित प्रश्न बैंक आवश्यक होगा।</Text>
    </ScrollView>}
    {screen === "test" && q && <View style={styles.content}>
      <Text style={styles.testMeta}>{selectedExam}  •  प्रश्न {index+1}/{testQuestions.length}</Text>
      <View style={styles.progress}><View style={[styles.progressFill,{width:`${((index+1)/testQuestions.length)*100}%`}]}/></View>
      <Text style={styles.question}>{q.question}</Text>
      {q.options.map((op,i) => <TouchableOpacity key={op} onPress={() => choose(op)} style={[styles.option, answers[q.id]===op && styles.optionSelected]}><Text style={styles.optionText}>{String.fromCharCode(65+i)}. {op}</Text></TouchableOpacity>)}
      <View style={styles.nav}>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => setIndex(Math.max(0,index-1))}><Text style={styles.secondaryText}>पिछला</Text></TouchableOpacity>
        {index < testQuestions.length-1 ? <TouchableOpacity style={styles.primaryButton} onPress={() => setIndex(index+1)}><Text style={styles.primaryText}>अगला प्रश्न</Text></TouchableOpacity> : <TouchableOpacity style={styles.primaryButton} onPress={finish}><Text style={styles.primaryText}>टेस्ट समाप्त करें</Text></TouchableOpacity>}
      </View>
    </View>}
    {screen === "result" && result && <View style={styles.content}>
      <Text style={styles.resultIcon}>🏆</Text><Text style={styles.resultTitle}>टेस्ट पूरा हुआ!</Text>
      <Text style={styles.score}>{result.correct} / {result.total}</Text>
      <Text style={styles.sub}>सही उत्तर</Text>
      <View style={styles.resultRow}><Text>गलत उत्तर</Text><Text style={styles.bold}>{result.wrong}</Text></View>
      <View style={styles.resultRow}><Text>अनुत्तरित</Text><Text style={styles.bold}>{testQuestions.length - Object.keys(answers).length}</Text></View>
      <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen("review")}><Text style={styles.primaryText}>उत्तर और व्याख्या देखें</Text></TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={() => setScreen("home")}><Text style={styles.secondaryText}>होम पर जाएँ</Text></TouchableOpacity>
    </View>}
    {screen === "review" && <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.section}>उत्तर समीक्षा</Text>
      {testQuestions.map((item,i)=><View key={item.id} style={styles.reviewCard}><Text style={styles.reviewQ}>{i+1}. {item.question}</Text><Text style={styles.correct}>सही उत्तर: {item.answer}</Text><Text style={styles.explain}>{item.explanation}</Text></View>)}
      <TouchableOpacity style={styles.primaryButton} onPress={() => setScreen("home")}><Text style={styles.primaryText}>होम पर जाएँ</Text></TouchableOpacity>
    </ScrollView>}
    {screen === "info" && <View style={styles.content}><Text style={styles.section}>आपकी प्रगति</Text><Text style={styles.sub}>इस डेमो में प्रगति केवल वर्तमान टेस्ट तक सीमित है। स्थायी टेस्ट हिस्ट्री और रैंकिंग के लिए अकाउंट व सर्वर जोड़ा जाएगा।</Text><TouchableOpacity style={styles.primaryButton} onPress={() => setScreen("home")}><Text style={styles.primaryText}>होम पर जाएँ</Text></TouchableOpacity></View>}
    <View style={styles.footer}><Text style={styles.footerText}>RANKERS HUB  •  सीखें और आगे बढ़ें</Text></View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
 safe:{flex:1,backgroundColor:"#F3F6FA"}, header:{backgroundColor:BLUE,padding:18,paddingTop:22},logo:{color:"white",fontSize:23,fontWeight:"900",letterSpacing:1},tag:{color:"#D5E3F2",fontSize:10,letterSpacing:2,marginTop:3},
 content:{padding:18,paddingBottom:35},welcome:{fontSize:23,fontWeight:"800",color:BLUE},sub:{color:"#637083",marginTop:5,marginBottom:15},hero:{backgroundColor:BLUE,borderRadius:18,padding:18,marginVertical:12},heroTitle:{color:"white",fontSize:19,fontWeight:"800"},heroText:{color:"#D5E3F2",marginVertical:8},goldButton:{backgroundColor:GOLD,borderRadius:10,padding:13,alignItems:"center",marginTop:8},goldText:{color:BLUE,fontWeight:"800"},
 section:{fontSize:18,fontWeight:"800",color:BLUE,marginTop:18,marginBottom:10},chips:{flexDirection:"row",flexWrap:"wrap",gap:8},chip:{borderWidth:1,borderColor:"#CBD5E1",paddingVertical:9,paddingHorizontal:12,borderRadius:20,backgroundColor:"white"},chipActive:{backgroundColor:BLUE,borderColor:BLUE},chipText:{color:"#344256",fontSize:13},chipTextActive:{color:"white",fontWeight:"700"},
 grid:{flexDirection:"row",flexWrap:"wrap",gap:10},tile:{width:"48%",backgroundColor:"white",borderRadius:14,padding:14,borderWidth:1,borderColor:"#E3E9F0"},tileIcon:{fontSize:24},tileTitle:{fontWeight:"800",color:BLUE,marginTop:8},tileSub:{color:"#758195",fontSize:12,marginTop:3},note:{color:"#748094",fontSize:11,lineHeight:17,marginTop:20},
 testMeta:{color:"#65748A",fontWeight:"700"},progress:{height:7,backgroundColor:"#DDE5EF",borderRadius:8,marginTop:12,marginBottom:25},progressFill:{height:7,backgroundColor:GOLD,borderRadius:8},question:{fontSize:20,fontWeight:"800",color:BLUE,lineHeight:29,marginBottom:20},option:{backgroundColor:"white",borderWidth:1,borderColor:"#D8E0EA",padding:15,borderRadius:12,marginBottom:10},optionSelected:{borderColor:BLUE,backgroundColor:"#E8F0F8"},optionText:{color:"#24364D",fontSize:15},nav:{flexDirection:"row",justifyContent:"space-between",gap:10,marginTop:20},primaryButton:{backgroundColor:BLUE,padding:14,borderRadius:11,alignItems:"center",marginTop:15,flex:1},primaryText:{color:"white",fontWeight:"800"},secondaryButton:{borderWidth:1,borderColor:BLUE,padding:14,borderRadius:11,alignItems:"center",marginTop:15,flex:1},secondaryText:{color:BLUE,fontWeight:"800"},
 resultIcon:{fontSize:55,textAlign:"center",marginTop:35},resultTitle:{fontSize:24,fontWeight:"900",color:BLUE,textAlign:"center",marginTop:10},score:{fontSize:46,fontWeight:"900",color:BLUE,textAlign:"center",marginTop:18},resultRow:{flexDirection:"row",justifyContent:"space-between",padding:14,backgroundColor:"white",borderRadius:10,marginTop:8},bold:{fontWeight:"900",color:BLUE},reviewCard:{backgroundColor:"white",padding:14,borderRadius:12,marginBottom:10},reviewQ:{fontWeight:"800",color:BLUE,marginBottom:8},correct:{color:"#167348",fontWeight:"700"},explain:{color:"#5F6B7A",marginTop:5,lineHeight:20},footer:{padding:10,alignItems:"center",borderTopWidth:1,borderColor:"#E1E7EF",backgroundColor:"white"},footerText:{color:"#7C8798",fontSize:10,letterSpacing:1}
});