const words = 'I am never truest you.';

const splits = words.split('');
// console.log(splits);

const reveres = splits.reverse('');

// console.log(reveres);

const joins = reveres.join('');

// console.log(joins);
let reverescon='';
for (const letter of words){
    reverescon= letter+reverescon;
     console.log(letter,"=>",reverescon)
}