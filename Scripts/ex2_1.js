let hashtag= "#"
for(let i=1; i <=7; i++){
    console.log(hashtag);
    hashtag += "#"
}
//This was the suggested solution, pretty elegant
for (let line = "#"; line.length < 8; line += "#")
  console.log(line);