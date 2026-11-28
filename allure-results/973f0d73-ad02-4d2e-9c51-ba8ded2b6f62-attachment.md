# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter02\06_MouseActions_Test.spec.ts >> Mouse actions in playwright
- Location: tests\Chapter02\06_MouseActions_Test.spec.ts:4:1

# Error details

```
TimeoutError: locator.hover: Timeout 20000ms exceeded.
Call log:
  - waiting for getByLabel('Search by voice')
    - waiting for "https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E&rdr=1&rdrig=6E5BE2226647457B98548259…" navigation to finish...
    - navigated to "https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E&rdr=1&rdrig=6E5BE2226647457B98548259…"

```

# Page snapshot

```yaml
- generic [active] [ref=f25e1]:
  - banner [ref=f25e2]:
    - button "Skip to content" [ref=f25e3] [cursor=pointer]
    - button "Accessibility Feedback" [ref=f25e6] [cursor=pointer]
    - generic [ref=f25e9]:
      - link [ref=f25e10] [cursor=pointer]:
        - /url: /?FORM=Z9FD1
        - heading "Back to Bing search" [level=1] [ref=f25e11]
      - search [ref=f25e12]:
        - generic [ref=f25e14] [cursor=pointer]
        - searchbox "Enter your search here - Search suggestions will show as you type" [ref=f25e17]: playwright testers talk
        - button "Search using an image" [ref=f25e20] [cursor=pointer]
        - button "Search" [ref=f25e22] [cursor=pointer]
        - status [ref=f25e24]
    - complementary "Account Rewards and Preferences" [ref=f25e25]:
      - button "Microsoft Rewards" [ref=f25e26] [cursor=pointer]:
        - generic [ref=f25e27]: "24"
      - link "Sign in" [ref=f25e43] [cursor=pointer]:
        - /url: javascript:void(0)
    - navigation "Search Filter" [ref=f25e45]:
      - list [ref=f25e46]:
        - listitem [ref=f25e47]:
          - link "All" [ref=f25e48] [cursor=pointer]:
            - /url: /?scope=web&FORM=HDRSC1
        - listitem [ref=f25e49]:
          - link "AI Mode" [ref=f25e50] [cursor=pointer]:
            - /url: /copilotsearch?q=playwright+testers+talk&FORM=CSSCOP
        - listitem [ref=f25e53]:
          - link "Images" [ref=f25e54] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=1b0b90781a17bb730532fe13f7732abf5968340f5bda480061a4232a6ed954d4JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1L2ltYWdlcy9zZWFyY2g_cT1wbGF5d3JpZ2h0K3Rlc3RlcnMrdGFsayZGT1JNPUhEUlNDMg&ntb=1
        - listitem [ref=f25e55]:
          - link "Videos" [ref=f25e56] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=325d94c1f92e39cb4a17123682d8ad61fe1af1bafb0e26407a5ddb1ed1996632JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1L3ZpZGVvcy9zZWFyY2g_cT1wbGF5d3JpZ2h0K3Rlc3RlcnMrdGFsayZGT1JNPUhEUlNDMw&ntb=1
        - listitem [ref=f25e57]:
          - link "Maps" [ref=f25e58] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=ea90b15611dec04978ea292511206459f9fa02424196b80e52599565be95af90JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1L21hcHM_cT1wbGF5d3JpZ2h0K3Rlc3RlcnMrdGFsayZGT1JNPUhEUlNDNA&ntb=1
        - listitem [ref=f25e59]:
          - link "News" [ref=f25e60] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=4abffde5893910f6544116c36c78de5d90b80b5e776fd74fbfbd4d0547c0c04cJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1L25ld3Mvc2VhcmNoP3E9cGxheXdyaWdodCt0ZXN0ZXJzK3RhbGsmRk9STT1IRFJTQzY&ntb=1
        - listitem [ref=f25e61]:
          - button "More" [ref=f25e62] [cursor=pointer]
  - generic [ref=f25e66]:
    - main "Search Results" [ref=f25e67]:
      - generic [ref=f25e68]: 42,800 results
      - list [ref=f25e70]:
        - listitem [ref=f25e71]:
          - link "youtube.com" [ref=f25e73] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=307121760855d70aed39d65a4b62a5c7eaed9a246a20e02387fdff429d128cecJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhFZ1BSVkpScVpSUzh1dzhoaFZOUUNN&ntb=1
            - img "Global web icon" [ref=f25e77]
            - generic [ref=f25e78]:
              - generic [ref=f25e79]: youtube.com
              - generic [ref=f25e80]: https://www.youtube.com › playlist
          - heading [level=2] [ref=f25e83]:
            - link [ref=f25e84] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=307121760855d70aed39d65a4b62a5c7eaed9a246a20e02387fdff429d128cecJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhFZ1BSVkpScVpSUzh1dzhoaFZOUUNN&ntb=1
              - strong [ref=f25e85]: Playwright
              - text: by
              - strong [ref=f25e86]: Testers Talk
              - text: "- YouTube"
          - paragraph [ref=f25e88]: Playwright by Testers Talk Playwright tutorial playwright automation playwright automation tutorial playwright vs cypress playwright …
        - listitem [ref=f25e89]:
          - link "youtube.com" [ref=f25e91] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=db77b09d59f56dafe28f05a32d4964310c2cb565546d562d6d8c8e7cecb11ea4JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhFWG1ReE52S21kRHhBVmxvR1RIWE1y&ntb=1
            - img "Global web icon" [ref=f25e95]
            - generic [ref=f25e96]:
              - generic [ref=f25e97]: youtube.com
              - generic [ref=f25e98]: https://www.youtube.com › playlist
          - heading [level=2] [ref=f25e101]:
            - link [ref=f25e102] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=db77b09d59f56dafe28f05a32d4964310c2cb565546d562d6d8c8e7cecb11ea4JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhFWG1ReE52S21kRHhBVmxvR1RIWE1y&ntb=1
              - strong [ref=f25e103]: Playwright
              - text: TypeScript by
              - strong [ref=f25e104]: Testers Talk
              - text: "- YouTube"
          - paragraph [ref=f25e106]: Playwright TypeScript by Testers talk, Playwright TypeScript Fixtures, Playwright TypeScript Locators, Playwright TypeScript Page …
        - listitem [ref=f25e107]:
          - link "github.com" [ref=f25e109] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=67dcce7900f4190eafb176b94c8995f2c35221611065a9c5b8f25351cff0242bJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi8&ntb=1
            - img "Global web icon" [ref=f25e113]
            - generic [ref=f25e114]:
              - generic [ref=f25e115]: github.com
              - generic [ref=f25e116]: https://github.com › BakkappaN
          - heading [level=2] [ref=f25e119]:
            - link [ref=f25e120] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=67dcce7900f4190eafb176b94c8995f2c35221611065a9c5b8f25351cff0242bJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi8&ntb=1
              - strong [ref=f25e121]: BakkappaN
              - text: (
              - strong [ref=f25e122]: Testers Talk
              - text: ) ·
              - strong [ref=f25e123]: GitHub
          - paragraph [ref=f25e125]: In this Playwright with TypeScript Tutorial Full Course covered topics from basics to advance level. Playwright with TypeScript Full …
        - listitem [ref=f25e126]:
          - link "bakkappan.github.io" [ref=f25e128] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=b1c69866a4ea7cba0dd8e446bf0e19805d498ea273e4925269b2756a029c8f77JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL1BsYXl3cmlnaHRfVHlwZVNjcmlwdF9GdWxsQ291cnNlX0J5X1Rlc3RlcnNUYWxrLnBkZg&ntb=1
            - img "Global web icon" [ref=f25e132]
            - generic [ref=f25e133]:
              - generic [ref=f25e134]: bakkappan.github.io
              - generic [ref=f25e136]:
                - generic [ref=f25e137]: https://bakkappan.github.io › Testers-Talk-Practice-Site › Play…
                - text: · PDF file
          - heading [level=2] [ref=f25e138]:
            - link [ref=f25e139] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=b1c69866a4ea7cba0dd8e446bf0e19805d498ea273e4925269b2756a029c8f77JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL1BsYXl3cmlnaHRfVHlwZVNjcmlwdF9GdWxsQ291cnNlX0J5X1Rlc3RlcnNUYWxrLnBkZg&ntb=1
              - strong [ref=f25e140]: Playwright
              - text: _TypeScript_FullCourse_By_TestersTalk
          - paragraph [ref=f25e142]: "Step1: We need to install “Playwright Test for VSCode” extension. Step2: Press Ctrl+Shift+P or Command+Shift+P, enter “install …"
        - listitem [ref=f25e143]:
          - link "bakkappan.github.io" [ref=f25e145] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=58f9c81c919dd34adf9af8049d596530188c1e3110c909523eeac30f30ccedc6JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlLw&ntb=1
            - img "Global web icon" [ref=f25e149]
            - generic [ref=f25e150]:
              - generic [ref=f25e151]: bakkappan.github.io
              - generic [ref=f25e152]: https://bakkappan.github.io › Testers-Talk-Practice-Site
          - heading [level=2] [ref=f25e155]:
            - link [ref=f25e156] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=58f9c81c919dd34adf9af8049d596530188c1e3110c909523eeac30f30ccedc6JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlLw&ntb=1
              - strong [ref=f25e157]: Testers Talk
              - text: Practice Site - bakkappan.github.io
          - paragraph [ref=f25e159]: Getting Started with Playwright TypeScript. 2. Locators, Assertions, Hooks, Annotations & Actions. 3. Retry, Repeat, Tags, Visual …
        - listitem [ref=f25e160]:
          - link "playwright.dev" [ref=f25e162] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=ba813afd98ef66166a3ab3563c849d4a17e34aaa8a7025132a72dea803cc206aJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9wbGF5d3JpZ2h0LmRldi9kb2NzL3Rlc3QtcmVwb3J0ZXJz&ntb=1
            - img "Global web icon" [ref=f25e166]
            - generic [ref=f25e167]:
              - generic [ref=f25e168]: playwright.dev
              - generic [ref=f25e169]: https://playwright.dev › docs › test-reporters
          - heading [level=2] [ref=f25e172]:
            - link [ref=f25e173] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=ba813afd98ef66166a3ab3563c849d4a17e34aaa8a7025132a72dea803cc206aJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9wbGF5d3JpZ2h0LmRldi9kb2NzL3Rlc3QtcmVwb3J0ZXJz&ntb=1
              - text: Reporters |
              - strong [ref=f25e174]: Playwright
          - paragraph [ref=f25e176]: Playwright Test comes with a few built-in reporters for different needs and ability to provide custom reporters. The easiest way to try …
        - listitem [ref=f25e177]:
          - link "github.com" [ref=f25e179] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=537fdbd24cb0439c114281d79df4e9b0200e2f3a8f5fcbfcc786586ed4ef6025JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi9UZXN0ZXJzLVRhbGstUHJhY3RpY2UtU2l0ZS9ibG9iL21haW4vUGxheXdyaWdodF9UeXBlU2NyaXB0X0Z1bGxDb3Vyc2VfQnlfVGVzdGVyc1RhbGsucGRm&ntb=1
            - img "Global web icon" [ref=f25e183]
            - generic [ref=f25e184]:
              - generic [ref=f25e185]: github.com
              - generic [ref=f25e186]: https://github.com › BakkappaN › Testers-Talk-Practice-Site › blob › main › ...
          - heading [level=2] [ref=f25e189]:
            - link [ref=f25e190] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=537fdbd24cb0439c114281d79df4e9b0200e2f3a8f5fcbfcc786586ed4ef6025JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi9UZXN0ZXJzLVRhbGstUHJhY3RpY2UtU2l0ZS9ibG9iL21haW4vUGxheXdyaWdodF9UeXBlU2NyaXB0X0Z1bGxDb3Vyc2VfQnlfVGVzdGVyc1RhbGsucGRm&ntb=1
              - strong [ref=f25e191]: Testers
              - text: "-"
              - strong [ref=f25e192]: Talk
              - text: "-Practice-Site/"
              - strong [ref=f25e193]: Playwright
              - text: _TypeScript_FullCourse_By
          - paragraph [ref=f25e195]: Testers Talk Practice Site. Contribute to BakkappaN/Testers-Talk-Practice-Site development by creating an account on GitHub.
        - listitem [ref=f25e196]:
          - link "scribd.com" [ref=f25e198] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=753aadca6db91203e8bd5680fa330db32c24647a42b2a062ef9a65a728aff0e1JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cuc2NyaWJkLmNvbS9kb2N1bWVudC84NjEyMjU1NTAvUGxheXdyaWdodC1UeXBlU2NyaXB0LUZ1bGwtQ291cnNlLWJ5LVRlc3RlcnMtVGFsaw&ntb=1
            - img "Global web icon" [ref=f25e202]
            - generic [ref=f25e203]:
              - generic [ref=f25e204]: scribd.com
              - generic [ref=f25e205]: https://www.scribd.com › document › Playwright-TypeScript-Full...
          - heading [level=2] [ref=f25e208]:
            - link [ref=f25e209] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=753aadca6db91203e8bd5680fa330db32c24647a42b2a062ef9a65a728aff0e1JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cuc2NyaWJkLmNvbS9kb2N1bWVudC84NjEyMjU1NTAvUGxheXdyaWdodC1UeXBlU2NyaXB0LUZ1bGwtQ291cnNlLWJ5LVRlc3RlcnMtVGFsaw&ntb=1
              - strong [ref=f25e210]: Playwright
              - text: TypeScript Full Course Guide | PDF | Selenium (Software ...
          - paragraph [ref=f25e212]: Playwright TypeScript Full Course by Testers Talk - Free download as PDF File (.pdf), Text File (.txt) or read online for free. The …
        - listitem [ref=f25e213]:
          - link "playwright.dev" [ref=f25e215] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=4bd66e1dc78190e02e053d275ac9a11e20afe89bae774aba0e43384caae22f9eJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9wbGF5d3JpZ2h0LmRldi9jb21tdW5pdHkvbGl2ZS1zdHJlYW1z&ntb=1
            - img "Global web icon" [ref=f25e219]
            - generic [ref=f25e220]:
              - generic [ref=f25e221]: playwright.dev
              - generic [ref=f25e222]: https://playwright.dev › community › live-streams
          - heading [level=2] [ref=f25e225]:
            - link [ref=f25e226] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=4bd66e1dc78190e02e053d275ac9a11e20afe89bae774aba0e43384caae22f9eJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly9wbGF5d3JpZ2h0LmRldi9jb21tdW5pdHkvbGl2ZS1zdHJlYW1z&ntb=1
              - text: Live Streams |
              - strong [ref=f25e227]: Playwright
          - paragraph [ref=f25e229]: "Playwright Live: Exploring the Latest Features!"
        - listitem [ref=f25e230]:
          - link "scribd.com" [ref=f25e232] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=3922a6840cdbe9caf8880a1cd4ccfcc291f23640d9631cd629d6095d81eca1a3JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cuc2NyaWJkLmNvbS9kb2N1bWVudC85OTA1MTY2NDQvUGxheXdyaWdodC1UeXBlU2NyaXB0LUZ1bGxDb3Vyc2UtYnktVGVzdGVyc1RhbGs&ntb=1
            - img "Global web icon" [ref=f25e236]
            - generic [ref=f25e237]:
              - generic [ref=f25e238]: scribd.com
              - generic [ref=f25e239]: https://www.scribd.com › ... › Playwright-TypeScript-FullCourse-by-TestersTalk
          - heading [level=2] [ref=f25e242]:
            - link [ref=f25e243] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=3922a6840cdbe9caf8880a1cd4ccfcc291f23640d9631cd629d6095d81eca1a3JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=27d05232-9712-6747-3abb-4a2c960a66ed&u=a1aHR0cHM6Ly93d3cuc2NyaWJkLmNvbS9kb2N1bWVudC85OTA1MTY2NDQvUGxheXdyaWdodC1UeXBlU2NyaXB0LUZ1bGxDb3Vyc2UtYnktVGVzdGVyc1RhbGs&ntb=1
              - strong [ref=f25e244]: Playwright
              - text: TypeScript FullCourse by TestersTalk
          - paragraph [ref=f25e246]: The document outlines a comprehensive course on Playwright with TypeScript, covering topics such as installation, architecture, …
        - listitem [ref=f25e247]:
          - navigation "More results for playwright testers talk" [ref=f25e248]:
            - list [ref=f25e249]:
              - listitem [ref=f25e250]:
                - generic "Page 1" [ref=f25e251]: "1"
              - listitem [ref=f25e252]:
                - link "Page 2" [ref=f25e253] [cursor=pointer]:
                  - /url: /search?q=playwright+testers+talk&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E&rdr=1&rdrig=6E5BE2226647457B98548259978E1215&FPIG=2AAE3601B0A144B7858A69F3B4177A00&first=11&FORM=PERE
                  - text: "2"
              - listitem [ref=f25e254]:
                - link "Page 3" [ref=f25e255] [cursor=pointer]:
                  - /url: /search?q=playwright+testers+talk&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E&rdr=1&rdrig=6E5BE2226647457B98548259978E1215&FPIG=2AAE3601B0A144B7858A69F3B4177A00&first=21&FORM=PERE1
                  - text: "3"
              - listitem [ref=f25e256]:
                - link "Next page" [ref=f25e257] [cursor=pointer]:
                  - /url: /search?q=playwright+testers+talk&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E&rdr=1&rdrig=6E5BE2226647457B98548259978E1215&FPIG=2AAE3601B0A144B7858A69F3B4177A00&first=11&FORM=PORE
    - complementary "Additional Results" [ref=f25e258]:
      - list
    - complementary "Explore More"
  - generic [ref=f25e260]:
    - generic [ref=f25e261]: Enhance your search experience with a quick verification.
    - button "Verify" [ref=f25e265]
  - dialog "Quick Search"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | 
  4  | test('Mouse actions in playwright', async ({ page }) => {
  5  | 
  6  |     // Left button click
  7  |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  8  |     await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'left' });
  9  |    
  10 | 
  11 |     // Middle button click
  12 |    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  13 |     await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'middle' });
  14 |     
  15 | 
  16 |     // Right button click
  17 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  18 |   await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'right' });
  19 |     
  20 |     // Mouse hover
  21 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
> 22 |     await page.getByLabel('Search by voice').hover();
     |                                              ^ TimeoutError: locator.hover: Timeout 20000ms exceeded.
  23 | 
  24 |     // Double click
  25 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  26 |     await page.getByLabel('Search by voice').dblclick();
  27 | });
  28 | 
```