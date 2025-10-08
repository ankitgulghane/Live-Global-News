let BASEURL =
  "https://newsdata.io/api/1/latest?apikey=pub_97b7d461173f4b479abbbb2c1eababeb&q=india";
// async function test() {
//   let response = await fetch(BASEURL);
//   let data = await response.json();
//   console.log(data.results[0]);
// }
// test();
let search = document.querySelector(".searchbar input");
search.addEventListener("keydown", async function (event) {
  if (event.key === "Enter") {
    let userinput = search.value.toLowerCase();
    //console.log(userinput);
    BASEURL = `https://newsdata.io/api/1/latest?apikey=pub_97b7d461173f4b479abbbb2c1eababeb&q=${userinput}&language=hi`;
    let response = await fetch(BASEURL);
    let data = await response.json();
    console.log(data.results);

    document.getElementById("Art1Country").innerText =
      data.results[0].country[0];
    document.getElementById("Art1Category").innerText =
      data.results[0].category[0];
    document.getElementById("Art1Img").src = data.results[0].image_url;
    document.getElementById("Art1Heading").innerText = data.results[0].title;
    document.getElementById("Art1Description").innerText =
      data.results[0].description;
    document.getElementById("Art1pubDate").innerText = data.results[0].pubDate;
    let sourcename = data.results[0].source_name;
    document.getElementById("Art1PubName").innerText = `by  ${sourcename}`;
    document.getElementById("Art1SeeMore").href = data.results[0].link;

    document.getElementById("Art2Country").innerText =
      data.results[1].country[0];
    document.getElementById("Art2Category").innerText =
      data.results[1].category[0];
    document.getElementById("Art2Img").src = data.results[1].image_url;
    document.getElementById("Art2Heading").innerText = data.results[1].title;
    document.getElementById("Art2Description").innerText =
      data.results[1].description;
    document.getElementById("Art2pubDate").innerText = data.results[1].pubDate;
    let sourcename2 = data.results[1].source_name;
    document.getElementById("Art2PubName").innerText = `by  ${sourcename2}`;
    document.getElementById("ArtSeeMore2").href = data.results[1].link;

    document.getElementById("Art3Country").innerText =
      data.results[2].country[0];
    document.getElementById("Art3Category").innerText =
      data.results[2].category[0];
    document.getElementById("Art3Img").src = data.results[2].image_url;
    document.getElementById("Art3Heading").innerText = data.results[2].title;
    document.getElementById("Art3Description").innerText =
      data.results[2].description;
    document.getElementById("Art3pubDate").innerText = data.results[2].pubDate;
    let sourcename3 = data.results[2].source_name;
    document.getElementById("Art3PubName").innerText = `by  ${sourcename3}`;
    document.getElementById("ArtSeeMore3").href = data.results[2].link;

    document.getElementById("Art4Country").innerText =
      data.results[3].country[0];
    document.getElementById("Art4Category").innerText =
      data.results[3].category[0];
    document.getElementById("Art4Img").src = data.results[3].image_url;
    document.getElementById("Art4Heading").innerText = data.results[3].title;
    document.getElementById("Art4Description").innerText =
      data.results[3].description;
    document.getElementById("Art4pubDate").innerText = data.results[3].pubDate;
    let sourcename4 = data.results[3].source_name;
    document.getElementById("Art4PubName").innerText = `by  ${sourcename4}`;
    document.getElementById("ArtSeeMore4").href = data.results[3].link;

    document.getElementById("Art5Country").innerText =
      data.results[4].country[0];
    document.getElementById("Art5Category").innerText =
      data.results[4].category[0];
    document.getElementById("Art5Img").src = data.results[4].image_url;
    document.getElementById("Art5Heading").innerText = data.results[4].title;
    document.getElementById("Art5Description").innerText =
      data.results[4].description;
    document.getElementById("Art5pubDate").innerText = data.results[4].pubDate;
    let sourcename5 = data.results[4].source_name;
    document.getElementById("Art5PubName").innerText = `by  ${sourcename5}`;
    document.getElementById("ArtSeeMore5").href = data.results[4].link;

    document.getElementById("Art6Country").innerText =
      data.results[5].country[0];
    document.getElementById("Art6Category").innerText =
      data.results[5].category[0];
    document.getElementById("Art6Img").src = data.results[5].image_url;
    document.getElementById("Art6Heading").innerText = data.results[5].title;
    document.getElementById("Art6Description").innerText =
      data.results[5].description;
    document.getElementById("Art6pubDate").innerText = data.results[5].pubDate;
    let sourcename6 = data.results[5].source_name;
    document.getElementById("Art6PubName").innerText = `by  ${sourcename6}`;
    document.getElementById("ArtSeeMore6").href = data.results[5].link;

    document.getElementById("Art7Country").innerText =
      data.results[6].country[0];
    document.getElementById("Art7Category").innerText =
      data.results[6].category[0];
    document.getElementById("Art7Img").src = data.results[6].image_url;
    document.getElementById("Art7Heading").innerText = data.results[6].title;
    document.getElementById("Art7Description").innerText =
      data.results[6].description;
    document.getElementById("Art7pubDate").innerText = data.results[6].pubDate;
    let sourcename7 = data.results[6].source_name;
    document.getElementById("Art7PubName").innerText = `by  ${sourcename7}`;
    document.getElementById("ArtSeeMore7").href = data.results[6].link;

    document.getElementById("Art8Country").innerText =
      data.results[7].country[0];
    document.getElementById("Art8Category").innerText =
      data.results[7].category[0];
    document.getElementById("Art8Img").src = data.results[7].image_url;
    document.getElementById("Art8Heading").innerText = data.results[7].title;
    document.getElementById("Art8Description").innerText =
      data.results[7].description;
    document.getElementById("Art8pubDate").innerText = data.results[7].pubDate;
    let sourcename8 = data.results[7].source_name;
    document.getElementById("Art8PubName").innerText = `by  ${sourcename8}`;
    document.getElementById("ArtSeeMore8").href = data.results[7].link;

    document.getElementById("Art9Country").innerText =
      data.results[8].country[0];
    document.getElementById("Art9Category").innerText =
      data.results[8].category[0];
    document.getElementById("Art9Img").src = data.results[8].image_url;
    document.getElementById("Art9Heading").innerText = data.results[8].title;
    document.getElementById("Art9Description").innerText =
      data.results[8].description;
    document.getElementById("Art9pubDate").innerText = data.results[8].pubDate;
    let sourcename9 = data.results[8].source_name;
    document.getElementById("Art9PubName").innerText = `by  ${sourcename9}`;
    document.getElementById("ArtSeeMore9").href = data.results[8].link;

    document.getElementById("Art10Country").innerText =
      data.results[9].country[0];
    document.getElementById("Art10Category").innerText =
      data.results[9].category[0];
    document.getElementById("Art10Img").src = data.results[9].image_url;
    document.getElementById("Art10Heading").innerText = data.results[9].title;
    document.getElementById("Art10Description").innerText =
      data.results[9].description;
    document.getElementById("Art10pubDate").innerText = data.results[9].pubDate;
    let sourcename10 = data.results[9].source_name;
    document.getElementById("Art10PubName").innerText = `by  ${sourcename10}`;
    document.getElementById("ArtSeeMore10").href = data.results[9].link;

    for (let i; i < 10; i++) {
      if (data.results[i].image_url === null) {
        console.log(i, "Article has no image.");
      }
    }
  }
});
