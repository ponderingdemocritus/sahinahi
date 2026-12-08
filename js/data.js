/*
 * SahiNahi seed data.
 *
 * Title facts (name, language, release date, type, platform, genres,
 * director/creator, lead cast) are real and kept deliberately conservative.
 * Release dates are the original release (theatrical, or premiere date for
 * OTT series / direct-to-streaming films).
 *
 * `critic` and `audience` counts are ILLUSTRATIVE DEMO DATA. They are not
 * taken from any real review aggregator, critic or publication.
 *
 * `trending` and `newRelease` are curated editorial flags.
 */
(function () {
  'use strict';

  var TITLES = [
    {
      id: '3-idiots', title: '3 Idiots', year: 2009, releaseDate: '2009-12-25',
      language: 'Hindi', type: 'movie', genres: ['Comedy', 'Drama'],
      director: 'Rajkumar Hirani',
      cast: ['Aamir Khan', 'R. Madhavan', 'Sharman Joshi', 'Kareena Kapoor'],
      synopsis: 'Two friends set out to find a long-lost college buddy, and relive their years at an elite engineering college where he questioned everything about rote learning.',
      critic: { sahi: 9, nahi: 1 }, audience: { sahi: 412, nahi: 38 },
      trending: true
    },
    {
      id: 'dangal', title: 'Dangal', year: 2016, releaseDate: '2016-12-23',
      language: 'Hindi', type: 'movie', genres: ['Sports', 'Drama', 'Biography'],
      director: 'Nitesh Tiwari',
      cast: ['Aamir Khan', 'Fatima Sana Shaikh', 'Sanya Malhotra', 'Sakshi Tanwar'],
      synopsis: 'Former wrestler Mahavir Singh Phogat trains his daughters Geeta and Babita to compete at the highest level of the sport.',
      critic: { sahi: 10, nahi: 1 }, audience: { sahi: 380, nahi: 30 }
    },
    {
      id: 'gully-boy', title: 'Gully Boy', year: 2019, releaseDate: '2019-02-14',
      language: 'Hindi', type: 'movie', genres: ['Drama', 'Music'],
      director: 'Zoya Akhtar',
      cast: ['Ranveer Singh', 'Alia Bhatt', 'Siddhant Chaturvedi', 'Kalki Koechlin'],
      synopsis: 'A young man from Mumbai’s Dharavi finds his voice in the city’s underground hip-hop scene.',
      critic: { sahi: 8, nahi: 2 }, audience: { sahi: 210, nahi: 60 }
    },
    {
      id: 'andhadhun', title: 'Andhadhun', year: 2018, releaseDate: '2018-10-05',
      language: 'Hindi', type: 'movie', genres: ['Thriller', 'Crime', 'Comedy'],
      director: 'Sriram Raghavan',
      cast: ['Ayushmann Khurrana', 'Tabu', 'Radhika Apte'],
      synopsis: 'A pianist who pretends to be blind unwittingly becomes a witness to a murder.',
      critic: { sahi: 9, nahi: 1 }, audience: { sahi: 300, nahi: 25 }
    },
    {
      id: '12th-fail', title: '12th Fail', year: 2023, releaseDate: '2023-10-27',
      language: 'Hindi', type: 'movie', genres: ['Drama', 'Biography'],
      director: 'Vidhu Vinod Chopra',
      cast: ['Vikrant Massey', 'Medha Shankar', 'Anant V Joshi', 'Anshumaan Pushkar'],
      synopsis: 'Based on the life of Manoj Kumar Sharma, who climbs out of poverty in Chambal to clear the UPSC exam and become an IPS officer.',
      critic: { sahi: 8, nahi: 1 }, audience: { sahi: 350, nahi: 20 },
      trending: true, newRelease: true
    },
    {
      id: 'jai-bhim', title: 'Jai Bhim', year: 2021, releaseDate: '2021-11-02',
      language: 'Tamil', type: 'movie', platform: 'Prime Video', genres: ['Drama', 'Legal'],
      director: 'T. J. Gnanavel',
      cast: ['Suriya', 'Lijomol Jose', 'K. Manikandan', 'Rajisha Vijayan'],
      synopsis: 'Lawyer Chandru takes up the case of a tribal woman whose husband disappears from police custody.',
      critic: { sahi: 7, nahi: 1 }, audience: { sahi: 280, nahi: 22 },
      note: 'Released directly on Prime Video.'
    },
    {
      id: 'vikram', title: 'Vikram', year: 2022, releaseDate: '2022-06-03',
      language: 'Tamil', type: 'movie', genres: ['Action', 'Thriller'],
      director: 'Lokesh Kanagaraj',
      cast: ['Kamal Haasan', 'Vijay Sethupathi', 'Fahadh Faasil'],
      synopsis: 'A special investigations team chases a string of killings by masked men, which leads to a drug syndicate and a man everyone thought was dead.',
      critic: { sahi: 6, nahi: 3 }, audience: { sahi: 330, nahi: 45 },
      trending: true
    },
    {
      id: 'super-deluxe', title: 'Super Deluxe', year: 2019, releaseDate: '2019-03-29',
      language: 'Tamil', type: 'movie', genres: ['Drama', 'Comedy', 'Crime'],
      director: 'Thiagarajan Kumararaja',
      cast: ['Vijay Sethupathi', 'Fahadh Faasil', 'Samantha Ruth Prabhu', 'Ramya Krishnan'],
      synopsis: 'Several strangers in Chennai have their lives upended over the course of a single strange day.',
      critic: { sahi: 7, nahi: 2 }, audience: { sahi: 150, nahi: 40 }
    },
    {
      id: 'rrr', title: 'RRR', year: 2022, releaseDate: '2022-03-25',
      language: 'Telugu', type: 'movie', genres: ['Action', 'Drama', 'Period'],
      director: 'S. S. Rajamouli',
      cast: ['N. T. Rama Rao Jr.', 'Ram Charan', 'Ajay Devgn', 'Alia Bhatt'],
      synopsis: 'A fictional story about revolutionaries Alluri Sitarama Raju and Komaram Bheem, set in 1920s colonial India.',
      critic: { sahi: 9, nahi: 2 }, audience: { sahi: 520, nahi: 80 },
      trending: true
    },
    {
      id: 'baahubali-2', title: 'Baahubali 2: The Conclusion', year: 2017, releaseDate: '2017-04-28',
      language: 'Telugu', type: 'movie', genres: ['Action', 'Fantasy', 'Period'],
      director: 'S. S. Rajamouli',
      cast: ['Prabhas', 'Rana Daggubati', 'Anushka Shetty', 'Tamannaah Bhatia'],
      synopsis: 'Mahendra Baahubali learns the story of his father Amarendra, and why Kattappa killed him.',
      critic: { sahi: 7, nahi: 3 }, audience: { sahi: 600, nahi: 90 }
    },
    {
      id: 'pushpa-the-rise', title: 'Pushpa: The Rise', year: 2021, releaseDate: '2021-12-17',
      language: 'Telugu', type: 'movie', genres: ['Action', 'Crime'],
      director: 'Sukumar',
      cast: ['Allu Arjun', 'Rashmika Mandanna', 'Fahadh Faasil', 'Sunil'],
      synopsis: 'A labourer rises through a red sandalwood smuggling syndicate in the Seshachalam forests.',
      critic: { sahi: 4, nahi: 5 }, audience: { sahi: 410, nahi: 120 }
    },
    {
      id: 'drishyam', title: 'Drishyam', year: 2013, releaseDate: '2013-12-19',
      language: 'Malayalam', type: 'movie', genres: ['Thriller', 'Crime', 'Drama'],
      director: 'Jeethu Joseph',
      cast: ['Mohanlal', 'Meena', 'Asha Sarath', 'Siddique'],
      synopsis: 'Cable TV operator Georgekutty uses everything he has learned from watching films to protect his family after an accidental death.',
      critic: { sahi: 8, nahi: 1 }, audience: { sahi: 260, nahi: 18 }
    },
    {
      id: 'kumbalangi-nights', title: 'Kumbalangi Nights', year: 2019, releaseDate: '2019-02-07',
      language: 'Malayalam', type: 'movie', genres: ['Drama', 'Comedy'],
      director: 'Madhu C. Narayanan',
      cast: ['Soubin Shahir', 'Shane Nigam', 'Sreenath Bhasi', 'Fahadh Faasil'],
      synopsis: 'Four brothers who barely get along share a ramshackle home in a fishing village on the edge of Kochi.',
      critic: { sahi: 7, nahi: 1 }, audience: { sahi: 170, nahi: 15 }
    },
    {
      id: 'manjummel-boys', title: 'Manjummel Boys', year: 2024, releaseDate: '2024-02-22',
      language: 'Malayalam', type: 'movie', genres: ['Survival', 'Thriller', 'Drama'],
      director: 'Chidambaram',
      cast: ['Soubin Shahir', 'Sreenath Bhasi', 'Balu Varghese', 'Ganapathi'],
      synopsis: 'Based on real events from 2006: a group of friends from Kochi visit Kodaikanal, and one of them falls into the Guna Caves.',
      critic: { sahi: 6, nahi: 1 }, audience: { sahi: 240, nahi: 20 },
      trending: true, newRelease: true
    },
    {
      id: 'kgf-chapter-1', title: 'KGF: Chapter 1', year: 2018, releaseDate: '2018-12-21',
      language: 'Kannada', type: 'movie', genres: ['Action', 'Crime', 'Period'],
      director: 'Prashanth Neel',
      cast: ['Yash', 'Srinidhi Shetty', 'Ramachandra Raju', 'Anant Nag'],
      synopsis: 'Rocky, a gangster raised on the streets of Bombay, enters the Kolar Gold Fields on a mission to take down its overlord.',
      critic: { sahi: 5, nahi: 4 }, audience: { sahi: 450, nahi: 110 }
    },
    {
      id: 'kantara', title: 'Kantara', year: 2022, releaseDate: '2022-09-30',
      language: 'Kannada', type: 'movie', genres: ['Action', 'Thriller', 'Drama'],
      director: 'Rishab Shetty',
      cast: ['Rishab Shetty', 'Sapthami Gowda', 'Kishore', 'Achyuth Kumar'],
      synopsis: 'In coastal Karnataka, a Kambala champion clashes with a forest officer over land tied to the local Bhoota Kola tradition.',
      critic: { sahi: 6, nahi: 3 }, audience: { sahi: 390, nahi: 60 },
      trending: true, newRelease: true
    },
    {
      id: 'pather-panchali', title: 'Pather Panchali', year: 1955, releaseDate: '1955-08-26',
      language: 'Bengali', type: 'movie', genres: ['Drama'],
      director: 'Satyajit Ray',
      cast: ['Subir Banerjee', 'Kanu Banerjee', 'Karuna Banerjee', 'Uma Dasgupta'],
      synopsis: 'Young Apu and his elder sister Durga grow up in a poor family in a village in Bengal.',
      critic: { sahi: 4, nahi: 0 }, audience: { sahi: 90, nahi: 5 }
    },
    {
      id: 'sairat', title: 'Sairat', year: 2016, releaseDate: '2016-04-29',
      language: 'Marathi', type: 'movie', genres: ['Romance', 'Drama'],
      director: 'Nagraj Manjule',
      cast: ['Rinku Rajguru', 'Akash Thosar', 'Tanaji Galgunde', 'Arbaz Shaikh'],
      synopsis: 'Archi and Parshya fall in love across caste lines in a village in Maharashtra, and pay for it.',
      critic: { sahi: 6, nahi: 2 }, audience: { sahi: 230, nahi: 35 }
    },
    {
      id: 'court', title: 'Court', year: 2015, releaseDate: '2015-04-17',
      language: 'Marathi', type: 'movie', genres: ['Drama', 'Legal'],
      director: 'Chaitanya Tamhane',
      cast: ['Vira Sathidar', 'Vivek Gomber', 'Geetanjali Kulkarni', 'Pradeep Joshi'],
      synopsis: 'An ageing folk singer is put on trial in a Mumbai sessions court, accused of inciting a sewer worker’s suicide.',
      critic: { sahi: 3, nahi: 0 }, audience: { sahi: 40, nahi: 8 },
      note: 'Premiered at the Venice Film Festival in 2014; date shown is the Indian theatrical release.'
    },
    {
      id: 'panchayat', title: 'Panchayat', year: 2020, releaseDate: '2020-04-03',
      language: 'Hindi', type: 'series', platform: 'Prime Video', genres: ['Comedy', 'Drama'],
      director: 'Deepak Kumar Mishra', directorLabel: 'Director', producer: 'The Viral Fever (TVF)',
      cast: ['Jitendra Kumar', 'Raghubir Yadav', 'Neena Gupta', 'Chandan Roy'],
      synopsis: 'An engineering graduate with few options takes a job as secretary of the panchayat office in the remote village of Phulera.',
      critic: { sahi: 6, nahi: 1 }, audience: { sahi: 330, nahi: 25 },
      trending: true
    },
    {
      id: 'scam-1992', title: 'Scam 1992: The Harshad Mehta Story', year: 2020, releaseDate: '2020-10-09',
      language: 'Hindi', type: 'series', platform: 'SonyLIV', genres: ['Drama', 'Biography', 'Crime'],
      director: 'Hansal Mehta', directorLabel: 'Director',
      cast: ['Pratik Gandhi', 'Shreya Dhanwanthary', 'Hemant Kher', 'Satish Kaushik'],
      synopsis: 'The rise and fall of Bombay stockbroker Harshad Mehta, adapted from the book by Sucheta Dalal and Debashis Basu.',
      critic: { sahi: 8, nahi: 1 }, audience: { sahi: 420, nahi: 30 },
      trending: true
    },
    {
      id: 'the-family-man', title: 'The Family Man', year: 2019, releaseDate: '2019-09-20',
      language: 'Hindi', type: 'series', platform: 'Prime Video', genres: ['Action', 'Thriller', 'Drama'],
      director: 'Raj & DK', directorLabel: 'Creators',
      cast: ['Manoj Bajpayee', 'Priyamani', 'Sharib Hashmi', 'Neeraj Madhav'],
      synopsis: 'A middle-class family man secretly works as an analyst and field agent for a fictional national intelligence agency.',
      critic: { sahi: 7, nahi: 2 }, audience: { sahi: 300, nahi: 45 }
    },
    {
      id: 'paatal-lok', title: 'Paatal Lok', year: 2020, releaseDate: '2020-05-15',
      language: 'Hindi', type: 'series', platform: 'Prime Video', genres: ['Crime', 'Thriller'],
      director: 'Sudip Sharma', directorLabel: 'Creator',
      cast: ['Jaideep Ahlawat', 'Abhishek Banerjee', 'Ishwak Singh', 'Gul Panag'],
      synopsis: 'A passed-over Delhi police inspector is handed a high-profile case: four suspects arrested for plotting to kill a famous journalist.',
      critic: { sahi: 4, nahi: 3 }, audience: { sahi: 200, nahi: 50 },
      newRelease: true
    }
  ];

  /* Clearly fictional demo critics and outlets. None of these exist. */
  var DEMO_CRITICS = [
    'Demo Critic A', 'Demo Critic B', 'Demo Critic C', 'Demo Critic D',
    'Demo Critic E', 'Demo Critic F', 'Demo Critic G', 'Demo Critic H',
    'Demo Critic I', 'Demo Critic J', 'Demo Critic K', 'Demo Critic L'
  ];
  var DEMO_OUTLETS = [
    'Sample Review Desk', 'Placeholder Film Weekly', 'Illustrative Screen Notes',
    'Example Matinee Digest', 'Mock Interval Review', 'Specimen Cinema Journal'
  ];
  var SAHI_LINES = [
    'Assured direction and committed performances carry this one. Sahi.',
    'Knows exactly what it wants to be, and gets there. An easy recommendation.',
    'The writing earns its big moments. Worth your evening.',
    'Rooted, specific and confident. It lingers after the credits.',
    'Strong craft across the board; a few loose threads barely matter.',
    'Engaging from start to finish, with a lead turn that anchors it.'
  ];
  var NAHI_LINES = [
    'Ambitious, but the pacing sags badly in the second half.',
    'Big on spectacle, thin on character. Not for me.',
    'Some good scenes, but the whole never comes together.',
    'Overlong and uneven; the strong moments get buried.'
  ];
  var AUDIENCE_SAHI = [
    'Watched it with family, everyone loved it.',
    'Rewatched twice already. Totally sahi!',
    'Great performances, great music. Paisa vasool.',
    'Did not expect to get this emotional. Must watch.'
  ];
  var AUDIENCE_NAHI = [
    'Too long for me, lost interest midway.',
    'Overhyped. Decent, but not my thing.'
  ];

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* Deterministic demo critic reviews matching the counts above. */
  function criticReviews(t) {
    var out = [];
    var seed = hash(t.id);
    var total = t.critic.sahi + t.critic.nahi;
    for (var i = 0; i < total; i++) {
      var verdict = i < t.critic.sahi ? 'sahi' : 'nahi';
      var lines = verdict === 'sahi' ? SAHI_LINES : NAHI_LINES;
      out.push({
        critic: DEMO_CRITICS[(seed + i) % DEMO_CRITICS.length],
        outlet: DEMO_OUTLETS[(seed + i * 7) % DEMO_OUTLETS.length],
        verdict: verdict,
        text: lines[(seed + i * 3) % lines.length]
      });
    }
    // Interleave so the list doesn't show all Sahi then all Nahi.
    return out.sort(function (a, b) {
      return (hash(t.id + a.critic) % 97) - (hash(t.id + b.critic) % 97);
    });
  }

  /* A few written demo audience reviews; they are part of the seeded counts. */
  function seededAudienceReviews(t) {
    var seed = hash(t.id + 'aud');
    var ratio = t.audience.sahi / (t.audience.sahi + t.audience.nahi);
    var n = 3;
    var out = [];
    for (var i = 0; i < n; i++) {
      var verdict = (i === n - 1 && ratio < 0.9) ? 'nahi' : 'sahi';
      var lines = verdict === 'sahi' ? AUDIENCE_SAHI : AUDIENCE_NAHI;
      out.push({
        username: 'demo_viewer_' + ((seed + i * 13) % 90 + 10),
        verdict: verdict,
        text: lines[(seed + i) % lines.length],
        demo: true
      });
    }
    return out;
  }

  TITLES.forEach(function (t) {
    t.criticReviews = criticReviews(t);
    t.seedAudienceReviews = seededAudienceReviews(t);
  });

  window.SAHINAHI_DATA = {
    titles: TITLES,
    languages: ['Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Bengali', 'Marathi'],
    certifiedRule: { minPercent: 75, minReviews: 5 }
  };
})();
