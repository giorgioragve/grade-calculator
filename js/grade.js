// სახელის კითხვა
const nameAnswer = prompt('სტუდენტის სახელი:');
// სახელი თუ ცარიელია
const student = nameAnswer && nameAnswer.trim() ? nameAnswer.trim() : 'სტუდენტი';
// ქულის კითხვა
const scoreAnswer = prompt('ქულა (0–100):');
// პასუხი ცარიელია თუ არა
const hasScoreText = scoreAnswer !== null && scoreAnswer.trim() !== '';
// სტრინგის რიცხვად გადაქცევა
const score = hasScoreText ? Number(scoreAnswer) : NaN;

// სახელის დაბეჭდვა
console.log(`სტუდენტი: ${student}`);

// ქულა 0-დან 100-მდეა თუ არა
const isValid = score >= 0 && score <= 100;

if (!isValid) {
    console.log('ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე');
    alert('ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე');
} else {
    // შეფასება ქულის მიხედვით
    let grade;

    if (score >= 91) {
        grade = 'A';
    } else if (score >= 81) {
        grade = 'B';
    } else if (score >= 71) {
        grade = 'C';
    } else if (score >= 61) {
        grade = 'D';
    } else if (score >= 51) {
        grade = 'E';
    } else {
        grade = 'F';
    }

    // კომენტარი შეფასების მიხედვით
    let comment;

    switch (grade) {
        case 'A':
            comment = 'ფრიადი!';
            break;
        case 'B':
            comment = 'ძალიან კარგი';
            break;
        case 'C':
            comment = 'კარგი';
            break;
        case 'D':
            comment = 'დამაკმაყოფილებელი';
            break;
        case 'E':
            comment = 'საკმარისი';
            break;
        default:
            // F
            comment = 'ვერ ჩააბარე — სცადე ხელახლა';
    }

    //ვერ ჩააბარა, ჩააბარა
    const result = grade === 'F' ? 'ვერ ჩააბარა' : 'ჩააბარა';

    // შედეგის დაბეჭდვა
    console.log(`ქულა: ${score}`);
    console.log(`შეფასება: ${grade}`);
    console.log(`კომენტარი: ${comment}`);
    console.log(`სტატუსი: ${result}`);

    // შედეგი ალერტში
    alert(`${student} — ${grade} (${result})`);
}