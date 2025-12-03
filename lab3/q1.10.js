function countWords(sentence) {
    // แยกคำด้วยช่องว่างแล้วนับจำนวน
    const words = sentence.trim().split(/\s+/);
    return words.length;
}

// ตัวอย่างการใช้งาน
console.log(countWords("JavaScript is fun"));      // 3
console.log(countWords("   Hello world!  "));     // 2
console.log(countWords("One two   three four"));  // 4
