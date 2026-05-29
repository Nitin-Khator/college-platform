const http = require('http');

async function fetchRoute(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, data });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log("Starting tests...\n");
  const tests = [
    { name: "Homepage Load", path: "/" },
    { name: "Colleges Page Load", path: "/colleges" },
    { name: "Engineering Category Route", path: "/colleges?stream=Engineering" },
    { name: "Medical Category Route", path: "/colleges?stream=Medical" },
    { name: "Predictor Page Load", path: "/predictor" },
    { name: "API Colleges Default", path: "/api/colleges" },
    { name: "API Colleges Engineering Filter", path: "/api/colleges?stream=Engineering" },
    { name: "API Predictor Endpoint", path: "/api/predictor", method: "POST", body: { exam: "JEE Main", rank: 5000, category: "General", gender: "Neutral" } }
  ];

  let passed = 0;
  
  for (const test of tests) {
    process.stdout.write(`Testing [${test.name}]... `);
    try {
      const result = await fetchRoute(test.path, test.method || 'GET', test.body);
      if (result.statusCode >= 200 && result.statusCode < 400) {
        console.log(`✅ Passed (${result.statusCode})`);
        
        // For API routes, let's verify output
        if (test.path.startsWith('/api/') && result.data.trim().startsWith('{')) {
           const json = JSON.parse(result.data);
           if (test.path.includes('colleges') && json.colleges) {
              console.log(`   -> Returned ${json.colleges.length} colleges`);
           }
           if (test.path.includes('predictor') && json.recommendedColleges) {
              console.log(`   -> Predictor returned ${json.recommendedColleges.length} matches`);
           }
        }
        passed++;
      } else {
        console.log(`❌ Failed with status ${result.statusCode}`);
      }
    } catch (e) {
      console.log(`❌ Failed with error: ${e.message}`);
    }
  }

  // Get a specific college to test
  try {
    const res = await fetchRoute('/api/colleges?limit=1');
    const json = JSON.parse(res.data);
    if (json.colleges && json.colleges.length > 0) {
      const cid = json.colleges[0].id;
      process.stdout.write(`Testing [College Detail Page] for ${cid}... `);
      const cres = await fetchRoute(`/college/${cid}`);
      if (cres.statusCode === 200) {
        console.log(`✅ Passed (200)`);
        passed++;
      } else {
        console.log(`❌ Failed with status ${cres.statusCode}`);
      }
    }
  } catch(e) {}

  console.log(`\nTests completed: ${passed}/${tests.length + 1} passed.`);
}

runTests();
