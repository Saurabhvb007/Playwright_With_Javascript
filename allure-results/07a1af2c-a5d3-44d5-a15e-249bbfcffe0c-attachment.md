# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\02_DataDrivenTestingUsingJSON_Test.spec.ts >> Data Driven Testing Using JSON file in playwright : API by Testers Talk
- Location: tests\Chapter05\02_DataDrivenTestingUsingJSON_Test.spec.ts:22:5

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'API by Testers Talk', exact: true }).first()

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - banner [ref=f2e2]:
    - button "Skip to content" [ref=f2e3] [cursor=pointer]
    - button "Accessibility Feedback" [ref=f2e6] [cursor=pointer]
    - generic [ref=f2e9]:
      - link [ref=f2e10] [cursor=pointer]:
        - /url: /?FORM=Z9FD1
        - heading "Back to Bing search" [level=1] [ref=f2e11]
      - search [ref=f2e12]:
        - generic [ref=f2e14] [cursor=pointer]
        - searchbox "Enter your search here - Search suggestions will show as you type" [ref=f2e17]: JavaScript by Testers Talk
        - button "Search using voice" [ref=f2e22] [cursor=pointer]
        - button "Search using an image" [ref=f2e25] [cursor=pointer]
        - button "Search" [ref=f2e27] [cursor=pointer]
        - status [ref=f2e29]
    - complementary "Account Rewards and Preferences" [ref=f2e30]:
      - button "Microsoft Rewards" [ref=f2e31] [cursor=pointer]:
        - generic [ref=f2e32]: "3"
      - link "Sign in" [ref=f2e48] [cursor=pointer]:
        - /url: javascript:void(0)
    - navigation "Search Filter" [ref=f2e50]:
      - list [ref=f2e51]:
        - listitem [ref=f2e52]:
          - link "All" [ref=f2e53] [cursor=pointer]:
            - /url: /?scope=web&FORM=HDRSC1
        - listitem [ref=f2e54]:
          - link "AI Mode" [ref=f2e55] [cursor=pointer]:
            - /url: /copilotsearch?q=JavaScript+by+Testers+Talk&FORM=CSSCOP
        - listitem [ref=f2e58]:
          - link "Images" [ref=f2e59] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=fc48632001f0dcbebf901b0ac98a03a16d728cc43983b77f1d2b72a26b78a9c5JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L2ltYWdlcy9zZWFyY2g_cT1KYXZhU2NyaXB0K2J5K1Rlc3RlcnMrVGFsayZGT1JNPUhEUlNDMw&ntb=1
        - listitem [ref=f2e60]:
          - link "Videos" [ref=f2e61] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=bb2d5833d8e342661e07e121beb6591ca819298437219e565903240d415c9b40JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L3ZpZGVvcy9zZWFyY2g_cT1KYXZhU2NyaXB0K2J5K1Rlc3RlcnMrVGFsayZGT1JNPUhEUlNDNA&ntb=1
        - listitem [ref=f2e62]:
          - link "Maps" [ref=f2e63] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=5ac8378196f774789a88eaa4e1aa2b952eabe0c9d1984111e1e066aeb1260c07JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L21hcHM_cT1KYXZhU2NyaXB0K2J5K1Rlc3RlcnMrVGFsayZGT1JNPUhEUlNDNg&ntb=1
        - listitem [ref=f2e64]:
          - link "News" [ref=f2e65] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=4a81904459af7ca0bf5de160f100a0fe43546775c1a4cc87661a4c23c01399e3JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L25ld3Mvc2VhcmNoP3E9SmF2YVNjcmlwdCtieStUZXN0ZXJzK1RhbGsmRk9STT1IRFJTQzc&ntb=1
        - listitem [ref=f2e66]:
          - link "Shopping" [ref=f2e67] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=ef9cfe60e3c8eb13b766b053b1d5076485cefc6fd094fcd52a2b93a200871cd1JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L3Nob3AvdG9waWNzP3E9SmF2YVNjcmlwdCtieStUZXN0ZXJzK1RhbGsmRk9STT1TSE9QVEI&ntb=1
        - listitem [ref=f2e68]:
          - button "More" [ref=f2e69] [cursor=pointer]
  - main "Search Results" [ref=f2e74]:
    - generic [ref=f2e76]:
      - generic [aria-hidden] [ref=f2e77]:
        - generic [ref=f2e78] [cursor=pointer]
        - generic [ref=f2e80] [cursor=pointer]
        - generic [ref=f2e82] [cursor=pointer]
      - text: 2,140 results
    - generic [ref=f2e84]:
      - list [ref=f2e85]:
        - listitem [ref=f2e86]:
          - generic [ref=f2e88]:
            - region "Copilot Search" [ref=f2e89]:
              - generic [ref=f2e92]:
                - generic [ref=f2e97]:
                  - generic [ref=f2e98] [cursor=pointer]
                  - heading [level=2] [ref=f2e102]:
                    - link "JavaScript by Testers Talk" [ref=f2e103] [cursor=pointer]:
                      - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                  - generic [ref=f2e104]:
                    - superscript [ref=f2e105]:
                      - link "1" [ref=f2e106] [cursor=pointer]:
                        - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                    - superscript [ref=f2e107]:
                      - link "2" [ref=f2e108] [cursor=pointer]:
                        - /url: https://www.bing.com/ck/a?!&&p=6eec3f46b3f92b338f66d1feef1dc756a5b13963ca7a82d1a3c55bf420234206JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vQHRlc3RlcnN0YWxr&ntb=1
                    - superscript [ref=f2e109]:
                      - link "3" [ref=f2e110] [cursor=pointer]:
                        - /url: https://www.bing.com/ck/a?!&&p=4ac7baa80de7c95897fe78736eeae2727a458718f2460f07de01b81225ea1f57JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGU09VY1ZvX0NmYW04SV9JTzQ4M21W&ntb=1
                  - generic [ref=f2e111]:
                    - paragraph [ref=f2e114]:
                      - strong [ref=f2e115]: JavaScript by Testers Talk
                      - text: is a comprehensive YouTube playlist designed to help beginners and intermediate learners master JavaScript. The playlist consists of 38 videos, covering various aspects of JavaScript programming, from basic concepts to advanced topics.
                    - paragraph [ref=f2e118]: Overview of the Playlist
                    - paragraph [ref=f2e121]: The playlist starts with an introductory video that provides an overview of JavaScript and its importance in web development. It then progresses through a series of tutorials that cover fundamental concepts such as variables, data types, operators, and control structures. Each video is designed to build on the previous one, ensuring a smooth learning curve for viewers.
                    - paragraph [ref=f2e124]: Key Topics Covered
                    - list [ref=f2e127]:
                      - listitem [ref=f2e128]:
                        - paragraph [ref=f2e129]:
                          - strong [ref=f2e130]: JavaScript Basics
                          - text: ": The initial videos focus on the basics of JavaScript, including variables, reserved keywords, and variable mutability. These videos provide a solid foundation for understanding how JavaScript works."
                      - listitem [ref=f2e131]:
                        - paragraph [ref=f2e132]:
                          - strong [ref=f2e133]: Data Types and Operators
                          - text: ": The playlist covers different data types such as strings, numbers, and booleans, along with various operators like arithmetic, logical, and comparison operators."
                      - listitem [ref=f2e134]:
                        - paragraph [ref=f2e135]:
                          - strong [ref=f2e136]: Control Structures
                          - text: ": Viewers learn about control structures such as if-else statements, switch statements, and loops (for, while, and do-while). These concepts are crucial for writing efficient and effective code."
                      - listitem [ref=f2e137]:
                        - paragraph [ref=f2e138]:
                          - strong [ref=f2e139]: Functions and Objects
                          - text: ": The playlist delves into functions, objects, and arrays, explaining how to create and manipulate them. It also covers advanced topics like classes, inheritance, and constructors."
                      - listitem [ref=f2e140]:
                        - paragraph [ref=f2e141]:
                          - strong [ref=f2e142]: Regular Expressions and Error Handling
                          - text: ": The videos also cover regular expressions and error handling, which are essential for validating user input and managing exceptions in JavaScript."
                    - generic [ref=f2e143]:
                      - generic [ref=f2e147]:
                        - paragraph [ref=f2e150]: Practical Examples and Exercises
                        - paragraph [ref=f2e153]: Each video in the playlist includes practical examples and exercises to help viewers apply what they have learned. The examples are designed to be simple yet effective, allowing viewers to practice their skills and gain confidence in their coding abilities.
                        - paragraph [ref=f2e156]: Additional Resources
                        - paragraph [ref=f2e159]:
                          - text: In addition to the videos, the
                          - strong [ref=f2e160]: Testers Talk
                          - text: channel provides links to related resources, such as GitHub repositories, documentation, and other tutorials. These resources can help viewers deepen their understanding of JavaScript and explore related topics.
                        - paragraph [ref=f2e163]: Conclusion
                        - paragraph [ref=f2e166]:
                          - strong [ref=f2e167]: JavaScript by Testers Talk
                          - text: is an excellent resource for anyone looking to learn JavaScript from scratch or improve their existing skills. The well-structured playlist, combined with practical examples and additional resources, makes it an ideal choice for self-paced learning.
                      - generic [ref=f2e168]:
                        - generic [ref=f2e169]: "Learn more:"
                        - generic [ref=f2e171]:
                          - link "1 - youtube.com" [ref=f2e172] [cursor=pointer]:
                            - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                            - generic [ref=f2e174]: 1 -
                            - generic [ref=f2e175]: youtube.com
                          - link "2 - youtube.com" [ref=f2e176] [cursor=pointer]:
                            - /url: https://www.bing.com/ck/a?!&&p=6eec3f46b3f92b338f66d1feef1dc756a5b13963ca7a82d1a3c55bf420234206JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vQHRlc3RlcnN0YWxr&ntb=1
                            - generic [ref=f2e178]: 2 -
                            - generic [ref=f2e179]: youtube.com
                          - link "3 - youtube.com" [ref=f2e180] [cursor=pointer]:
                            - /url: https://www.bing.com/ck/a?!&&p=4ac7baa80de7c95897fe78736eeae2727a458718f2460f07de01b81225ea1f57JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGU09VY1ZvX0NmYW04SV9JTzQ4M21W&ntb=1
                            - generic [ref=f2e182]: 3 -
                            - generic [ref=f2e183]: youtube.com
                  - generic "See more" [ref=f2e186] [cursor=pointer]
                - generic [ref=f2e189]:
                  - 'link "JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners from YouTube · Duration: 4 hours 30 minutes 59 seconds · 14.3K views · uploaded on Sep 6, 2023 · uploaded by Testers Talk · Click to play." [ref=f2e193] [cursor=pointer]':
                    - /url: https://www.bing.com/ck/a?!&&p=3b054b45f10e0f446b3e317fcb9090abe804163e5a75a351b774d96ab692078bJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L3ZpZGVvcy9yaXZlcnZpZXcvcmVsYXRlZHZpZGVvP3E9SmF2YVNjcmlwdCtieStUZXN0ZXJzK1RhbGsmJm1pZD1CQjYzN0REOUNFQkUxM0I0RDA1MkJCNjM3REQ5Q0VCRTEzQjREMDUyJmNodXJsPWh0dHBzJTNhJTJmJTJmd3d3LnlvdXR1YmUuY29tJTJmY2hhbm5lbCUyZlVDdXRRaks1TjZ6SVQtdlhxWGE0V0kwQSZtY2lkPUMxMzhDQUFDMkFCODQzNDc5QjM3MjA2NTAyMjk4MkJGJkZPUk09VkFNR1pD&ntb=1
                    - generic [ref=f2e194]:
                      - generic [ref=f2e195]:
                        - img "JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners" [ref=f2e197]
                        - generic [ref=f2e199]: 4:30:59
                      - generic [ref=f2e203]:
                        - generic "JavaScript Tutorial Full Course | JavaScript Tutorial For Beginners" [ref=f2e204]
                        - generic [ref=f2e205]:
                          - generic [ref=f2e206]: YouTube
                          - text: › Testers Talk · 14.3K views · Sep 6, 2023
                  - 'link "Will JavaScript be impacted by automation testing tools based on JavaScript?, Here is a StackOverflow Survey Result showing popularity of various languages: Testers might feel they won''t be impacted by this but there are a lot of automation testing tools coming in the market which are based on JavaScript like Cypress, Protractor, Nightwatch, Puppeteer to name a few." [ref=f2e209] [cursor=pointer]':
                    - /url: https://www.bing.com/ck/a?!&&p=5640f7670f479eda254012f1bb53ec2b4e66f38fa743d4556320bc5e77e9111eJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYnVzaHJhYWxhbS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLTRqbDI&ntb=1
                    - generic [ref=f2e210]:
                      - generic [ref=f2e211]:
                        - generic [ref=f2e212]: Will JavaScript be impacted by automation testing tools based on JavaScript?
                        - paragraph [ref=f2e214]: "Here is a StackOverflow Survey Result showing popularity of various languages: Testers might feel they won't be impacted by this but there are a lot of automation testing tools coming in the market which are based on JavaScript like Cypress, Protractor, Nightwatch, Puppeteer to name a few."
                      - generic [ref=f2e215]: dev.to
                  - generic [ref=f2e220]:
                    - link "YouTube" [ref=f2e222] [cursor=pointer]:
                      - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                      - img "Global web icon" [ref=f2e226]
                      - generic [ref=f2e227]:
                        - generic [ref=f2e228]: YouTube
                        - generic [ref=f2e229]: https://www.youtube.com › playlist
                    - heading [level=2] [ref=f2e231]:
                      - link "JavaScript by Testers Talk☑️ - YouTube" [ref=f2e232] [cursor=pointer]:
                        - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                    - list [ref=f2e233]:
                      - listitem [ref=f2e234]:
                        - contentinfo [ref=f2e237]:
                          - link [ref=f2e238] [cursor=pointer]:
                            - /url: https://www.bing.com/ck/a?!&&p=e107fc5e51b924ade05e886bf1a74c2ae46e0ab75524e26fb87022fd18110e87JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1QTFVlRElsaW80VEhGTHJTMjl0Sm5QOXl6LVFLaG40bWRC&ntb=1
                            - text: by
                            - strong [ref=f2e239]: Testers Talk
                            - text: • Playlist • 38 videos • 8,286 views JavaScript
                            - strong [ref=f2e240]: by Testers Talk
                            - text: "#javascript #javascript_tutorial #javascriptinterview #programming #software #computer ...more"
            - generic [ref=f2e241]:
              - list "Please use arrow keys to navigate" [ref=f2e250]:
                - listitem [ref=f2e251]:
                  - link "Playwright TypeScript automation examples" [ref=f2e252] [cursor=pointer]:
                    - /url: https://www.bing.com/ck/a?!&&p=5cb9635bc69eba789ef94637f76c275f8c8694ea2d3bbcfe234f2a92b9bd1119JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L2NvcGlsb3RzZWFyY2g_cT1QbGF5d3JpZ2h0K1R5cGVTY3JpcHQrYXV0b21hdGlvbitleGFtcGxlcyZmb3JtPUNTU0FOUw&ntb=1
                - listitem [ref=f2e255]:
                  - link "Playwright TypeScript setup guide" [ref=f2e256] [cursor=pointer]:
                    - /url: https://www.bing.com/ck/a?!&&p=fb64805aa4fc742113a7c824b655d71ee44426abf87c51197be944e691c417adJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L2NvcGlsb3RzZWFyY2g_cT1QbGF5d3JpZ2h0K1R5cGVTY3JpcHQrc2V0dXArZ3VpZGUmZm9ybT1DU1NBTlM&ntb=1
                - listitem [ref=f2e259]:
                  - link "Run Node.js online" [ref=f2e260] [cursor=pointer]:
                    - /url: https://www.bing.com/ck/a?!&&p=8276efc74a0072b9e7cae959ee08eba3e8d9b0804df2f1c5f9b4ca225d5c0b25JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L2NvcGlsb3RzZWFyY2g_cT1SdW4rTm9kZS5qcytvbmxpbmUmZm9ybT1DU1NBTlM&ntb=1
              - generic [ref=f2e266]:
                - button "Like" [ref=f2e269] [cursor=pointer]
                - button "Dislike" [ref=f2e273] [cursor=pointer]
      - list [ref=f2e275]:
        - listitem [ref=f2e276]:
          - link "YouTube" [ref=f2e278] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=6eec3f46b3f92b338f66d1feef1dc756a5b13963ca7a82d1a3c55bf420234206JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vQHRlc3RlcnN0YWxr&ntb=1
            - img "Global web icon" [ref=f2e282]
            - generic [ref=f2e283]:
              - generic [ref=f2e284]: YouTube
              - generic [ref=f2e285]: https://www.youtube.com › @testerstalk
          - heading [level=2] [ref=f2e288]:
            - link "Testers Talk - YouTube" [ref=f2e289] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=6eec3f46b3f92b338f66d1feef1dc756a5b13963ca7a82d1a3c55bf420234206JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vQHRlc3RlcnN0YWxr&ntb=1
          - generic [ref=f2e290]:
            - paragraph [ref=f2e291]:
              - text: 🚀 Want to become an Automation Test Engineer in 2026 without spending thousands on courses? I've made my complete learning …
              - link "Read more" [ref=f2e292] [cursor=pointer]:
                - /url: https://www.bing.com/ck/a?!&&p=6eec3f46b3f92b338f66d1feef1dc756a5b13963ca7a82d1a3c55bf420234206JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cueW91dHViZS5jb20vQHRlc3RlcnN0YWxr&ntb=1
            - generic "Specific site informartion" [ref=f2e293]:
              - generic [ref=f2e294]:
                - text: "Missing:"
                - list [ref=f2e295]:
                  - listitem [ref=f2e296]: JavaScript
              - generic [ref=f2e297]:
                - text: "| Must include:"
                - list [ref=f2e298]:
                  - listitem [ref=f2e299]:
                    - link "JavaScript" [ref=f2e300] [cursor=pointer]:
                      - /url: https://www.bing.com/ck/a?!&&p=4fb618da7b77628fa2742d285e939071f197e49ae5ca9bcb425d263e65b5a111JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1L3NlYXJjaD9xPSUyMkphdmFTY3JpcHQlMjIrYnkrVGVzdGVycytUYWxrJkZPUk09TVVJTlJF&ntb=1
        - listitem [ref=f2e301]:
          - generic [ref=f2e302]:
            - link "Explore this image" [ref=f2e305] [cursor=pointer]:
              - /url: /images/search?view=detailV2&ccid=bIdaqzpv&id=92260D8C94E6FDD7A9273DE4DD33F71553630605&thid=OIP.bIdaqzpvNr7ZNXX_AJH1YgAAAA&mediaurl=https://avatars.githubusercontent.com/u/22426896?v=4?s=400&q=JavaScript+by+Testers+Talk&ck=417242E0360B46CE586C7B54664632D7&idpp=rc&expw=460&exph=460&form=rc2idp
            - generic [ref=f2e307]:
              - link "Github" [ref=f2e309] [cursor=pointer]:
                - /url: https://www.bing.com/ck/a?!&&p=04aac9ec7e7869192363322179b133a1b53240eb369cb6b304197defc2d2d0d2JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi8&ntb=1
                - img "Global web icon" [ref=f2e313]
                - generic [ref=f2e314]:
                  - generic [ref=f2e315]: Github
                  - generic [ref=f2e316]: https://github.com › BakkappaN
              - heading [level=2] [ref=f2e319]:
                - link "BakkappaN (Testers Talk) · GitHub" [ref=f2e320] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=04aac9ec7e7869192363322179b133a1b53240eb369cb6b304197defc2d2d0d2JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi8&ntb=1
              - paragraph [ref=f2e321]:
                - text: In this Playwright with TypeScript Tutorial Full Course covered topics from basics to advance level. …
                - link "Read more" [ref=f2e322] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=04aac9ec7e7869192363322179b133a1b53240eb369cb6b304197defc2d2d0d2JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9naXRodWIuY29tL0Jha2thcHBhTi8&ntb=1
        - listitem [ref=f2e324]:
          - link "bakkappan.github.io" [ref=f2e326] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=32eaf15c317a8ae21f1fe5863999738f78373193ddaaf6c9d5e0b7d1af73d230JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlLw&ntb=1
            - img "Global web icon" [ref=f2e330]
            - generic [ref=f2e331]:
              - generic [ref=f2e332]: bakkappan.github.io
              - generic [ref=f2e333]: https://bakkappan.github.io › Testers-Talk-Practice-Site
          - heading [level=2] [ref=f2e336]:
            - link "Testers Talk Practice Site - bakkappan.github.io" [ref=f2e337] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=32eaf15c317a8ae21f1fe5863999738f78373193ddaaf6c9d5e0b7d1af73d230JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlLw&ntb=1
          - paragraph [ref=f2e339]:
            - text: Getting Started with Playwright TypeScript. 2. Locators, Assertions, Hooks, Annotations & Actions. 3. Retry, Repeat, Tags, Visual …
            - link "Read more" [ref=f2e340] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=32eaf15c317a8ae21f1fe5863999738f78373193ddaaf6c9d5e0b7d1af73d230JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlLw&ntb=1
        - listitem [ref=f2e341]:
          - link "DEV Community" [ref=f2e343] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=3413453bd93a095622bbc490b46d721ab30916fc26beea0cdc984a3cd29eee83JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYXNoZWVzaG1pc3JhL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtMWRwag&ntb=1
            - img "Global web icon" [ref=f2e347]
            - generic [ref=f2e348]:
              - generic [ref=f2e349]: DEV Community
              - generic [ref=f2e350]: https://dev.to › asheeshmisra
          - heading [level=2] [ref=f2e353]:
            - link "JavaScript for Testers - Part 1 (Basics) - DEV Community" [ref=f2e354] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=3413453bd93a095622bbc490b46d721ab30916fc26beea0cdc984a3cd29eee83JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYXNoZWVzaG1pc3JhL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtMWRwag&ntb=1
          - paragraph [ref=f2e356]:
            - text: Sep 22, 2023 · This is a two part tutorial on getting up and running with JavaScript, for the testers, so that they can leverage this …
            - link "Read more" [ref=f2e357] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=3413453bd93a095622bbc490b46d721ab30916fc26beea0cdc984a3cd29eee83JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYXNoZWVzaG1pc3JhL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtMWRwag&ntb=1
        - listitem [ref=f2e358]:
          - link "navtutorial.com" [ref=f2e360] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=1c9f7a942355e3ecfdafca623db582b724df4262074136c4148106165040547fJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cubmF2dHV0b3JpYWwuY29tL2d1aWRlL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtY29tcGxldGUtZ3VpZGU&ntb=1
            - img "Global web icon" [ref=f2e364]
            - generic [ref=f2e365]:
              - generic [ref=f2e366]: navtutorial.com
              - generic [ref=f2e367]: https://www.navtutorial.com › guide › javascript-for-testers-complete-guide
          - heading [level=2] [ref=f2e370]:
            - link "Complete JavaScript for Testers Guide - navtutorial.com" [ref=f2e371] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=1c9f7a942355e3ecfdafca623db582b724df4262074136c4148106165040547fJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cubmF2dHV0b3JpYWwuY29tL2d1aWRlL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtY29tcGxldGUtZ3VpZGU&ntb=1
          - paragraph [ref=f2e373]:
            - text: Jul 19, 2026 · The complete JavaScript for testers guide — variables, functions, arrays/objects, loops, promises and async/await, and …
            - link "Read more" [ref=f2e374] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=1c9f7a942355e3ecfdafca623db582b724df4262074136c4148106165040547fJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly93d3cubmF2dHV0b3JpYWwuY29tL2d1aWRlL2phdmFzY3JpcHQtZm9yLXRlc3RlcnMtY29tcGxldGUtZ3VpZGU&ntb=1
        - listitem [ref=f2e375]:
          - link "tutorialspoint.com" [ref=f2e377] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=ee8304dd3c5e8620a64018b221a0cd36f9d3c5e9b1e816e377dbbeaf0433cf28JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9tYXJrZXQudHV0b3JpYWxzcG9pbnQuY29tL2NvdXJzZS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLWFuZC1xYS1nZXQtcmVhZHktZm9yLWF1dG9tYXRpb24vaW5kZXguYXNw&ntb=1
            - img "Global web icon" [ref=f2e381]
            - generic [ref=f2e382]:
              - generic [ref=f2e383]: tutorialspoint.com
              - generic [ref=f2e384]: https://market.tutorialspoint.com › course › javascript-for-testers-and-qa...
          - heading [level=2] [ref=f2e387]:
            - link "JavaScript for Testers and QA - Get Ready for Automation" [ref=f2e388] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=ee8304dd3c5e8620a64018b221a0cd36f9d3c5e9b1e816e377dbbeaf0433cf28JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9tYXJrZXQudHV0b3JpYWxzcG9pbnQuY29tL2NvdXJzZS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLWFuZC1xYS1nZXQtcmVhZHktZm9yLWF1dG9tYXRpb24vaW5kZXguYXNw&ntb=1
          - generic [ref=f2e389]:
            - paragraph [ref=f2e390]:
              - text: Join our 'JavaScript for Testers - Get Ready for Web Automation' course and dive into the world of JavaScript with a focus on web …
              - link "Read more" [ref=f2e391] [cursor=pointer]:
                - /url: https://www.bing.com/ck/a?!&&p=ee8304dd3c5e8620a64018b221a0cd36f9d3c5e9b1e816e377dbbeaf0433cf28JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9tYXJrZXQudHV0b3JpYWxzcG9pbnQuY29tL2NvdXJzZS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLWFuZC1xYS1nZXQtcmVhZHktZm9yLWF1dG9tYXRpb24vaW5kZXguYXNw&ntb=1
            - generic [ref=f2e393]:
              - list [ref=f2e394]:
                - listitem [ref=f2e395]:
                  - generic [ref=f2e396]:
                    - strong [ref=f2e397]: "Reviews:"
                    - text: "139"
              - list
        - listitem [ref=f2e398]:
          - generic [ref=f2e399]:
            - link "bakkappan.github.io" [ref=f2e400] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
              - img "Global web icon" [ref=f2e404]
            - generic [ref=f2e405]:
              - link "bakkappan.github.io" [ref=f2e406] [cursor=pointer]:
                - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
              - generic [ref=f2e408]:
                - link "bakkappan.github.io":
                  - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
                - generic [ref=f2e409]:
                  - link "bakkappan.github.io" [ref=f2e410] [cursor=pointer]:
                    - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
                    - generic [ref=f2e411]: https://bakkappan.github.io › Testers-Talk-Practic…
                    - text: · DOC file ·
                  - link "Web view" [ref=f2e412] [cursor=pointer]:
                    - /url: https://www.bing.com/ck/a?!&&p=59ebbd426df0d3e2b3ca9574ae9fda2599ebeb0151cce605ffec7c00ddfcc94eJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly92aWV3Lm9mZmljZWFwcHMubGl2ZS5jb20vb3Avdmlldy5hc3B4P3NyYz1odHRwcyUzQSUyRiUyRmJha2thcHBhbi5naXRodWIuaW8lMkZUZXN0ZXJzLVRhbGstUHJhY3RpY2UtU2l0ZSUyRkZ1bGxDb3Vyc2VEb2N1bWVudHMlMkZKYXZhU2NyaXB0X0JlZ2lubmVyc19Db3Vyc2VfYnlfVGVzdGVyc19UYWxrX0RvY3VtZW50LmRvY3g&ntb=1
          - heading [level=2] [ref=f2e413]:
            - link "javascript beginners Full course - bakkappan.github.io" [ref=f2e414] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
          - paragraph [ref=f2e416]:
            - text: Variables are nothing but user defined names provided to containers for storing values. variables must be identified with unique …
            - link "Read more" [ref=f2e417] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=15437dd9aa5e553aac83ff1ca2b3ea4c18905854451ca9a3c23c8f98d106b050JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9iYWtrYXBwYW4uZ2l0aHViLmlvL1Rlc3RlcnMtVGFsay1QcmFjdGljZS1TaXRlL0Z1bGxDb3Vyc2VEb2N1bWVudHMvSmF2YVNjcmlwdF9CZWdpbm5lcnNfQ291cnNlX2J5X1Rlc3RlcnNfVGFsa19Eb2N1bWVudC5kb2N4&ntb=1
        - listitem [ref=f2e418]:
          - link "DEV Community" [ref=f2e420] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=5640f7670f479eda254012f1bb53ec2b4e66f38fa743d4556320bc5e77e9111eJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYnVzaHJhYWxhbS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLTRqbDI&ntb=1
            - img "Global web icon" [ref=f2e424]
            - generic [ref=f2e425]:
              - generic [ref=f2e426]: DEV Community
              - generic [ref=f2e427]: https://dev.to › bushraalam
          - heading [level=2] [ref=f2e430]:
            - link "JavaScript For Testers - DEV Community" [ref=f2e431] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=5640f7670f479eda254012f1bb53ec2b4e66f38fa743d4556320bc5e77e9111eJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYnVzaHJhYWxhbS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLTRqbDI&ntb=1
          - paragraph [ref=f2e433]:
            - text: May 14, 2020 · Testers might feel they won't be impacted by this but there are a lot of automation testing tools coming in the market …
            - link "Read more" [ref=f2e434] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=5640f7670f479eda254012f1bb53ec2b4e66f38fa743d4556320bc5e77e9111eJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9kZXYudG8vYnVzaHJhYWxhbS9qYXZhc2NyaXB0LWZvci10ZXN0ZXJzLTRqbDI&ntb=1
        - listitem [ref=f2e435]:
          - link "onlineminitools.com" [ref=f2e437] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=a528d1a472fd98b196e62fee9b903884aef15c572f3b9da584bc9949fe14d9aeJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9vbmxpbmVtaW5pdG9vbHMuY29tL2phdmFzY3JpcHQtdGVzdGVy&ntb=1
            - img "Global web icon" [ref=f2e441]
            - generic [ref=f2e442]:
              - generic [ref=f2e443]: onlineminitools.com
              - generic [ref=f2e444]: https://onlineminitools.com › javascript-tester
          - heading [level=2] [ref=f2e447]:
            - link "JavaScript Tester - Test JavaScript Code Online with Console" [ref=f2e448] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=a528d1a472fd98b196e62fee9b903884aef15c572f3b9da584bc9949fe14d9aeJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9vbmxpbmVtaW5pdG9vbHMuY29tL2phdmFzY3JpcHQtdGVzdGVy&ntb=1
          - paragraph [ref=f2e450]:
            - text: A JavaScript Tester is an online tool that allows you to write, test, and execute JavaScript code directly in your browser. It provides a …
            - link "Read more" [ref=f2e451] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=a528d1a472fd98b196e62fee9b903884aef15c572f3b9da584bc9949fe14d9aeJmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cHM6Ly9vbmxpbmVtaW5pdG9vbHMuY29tL2phdmFzY3JpcHQtdGVzdGVy&ntb=1
        - listitem [ref=f2e452]:
          - navigation "More results for JavaScript by Testers Talk" [ref=f2e453]:
            - list [ref=f2e454]:
              - listitem [ref=f2e455]:
                - generic "Page 1" [ref=f2e456]: "1"
              - listitem [ref=f2e457]:
                - link "Page 2" [ref=f2e458] [cursor=pointer]:
                  - /url: /search?q=JavaScript+by+Testers+Talk&sp=-1&lq=0&pq=&sc=0-0&qs=n&sk=&cvid=85CCD792EDF94FEEBADCB767F50DACB3&FPIG=C138CAAC2AB843479B372065022982BF&first=10&FORM=PERE
                  - text: "2"
              - listitem [ref=f2e459]:
                - link "Page 3" [ref=f2e460] [cursor=pointer]:
                  - /url: /search?q=JavaScript+by+Testers+Talk&sp=-1&lq=0&pq=&sc=0-0&qs=n&sk=&cvid=85CCD792EDF94FEEBADCB767F50DACB3&FPIG=C138CAAC2AB843479B372065022982BF&first=20&FORM=PERE1
                  - text: "3"
              - listitem [ref=f2e461]:
                - link "Next page" [ref=f2e462] [cursor=pointer]:
                  - /url: /search?q=JavaScript+by+Testers+Talk&sp=-1&lq=0&pq=&sc=0-0&qs=n&sk=&cvid=85CCD792EDF94FEEBADCB767F50DACB3&FPIG=C138CAAC2AB843479B372065022982BF&first=10&FORM=PORE
      - complementary "Additional Results" [ref=f2e463]:
        - list
  - contentinfo [ref=f2e464]:
    - generic [ref=f2e465]:
      - list:
        - listitem [ref=f2e466]:
          - link "Privacy" [ref=f2e467] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=d5eaaf554edfcdc04a98cd815343ca8bdb2f9fd341819fd3233c4c1ebd65aa28JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cDovL2dvLm1pY3Jvc29mdC5jb20vZndsaW5rLz9MaW5rSWQ9NTIxODM5&ntb=1
        - listitem [ref=f2e468]:
          - link "Terms" [ref=f2e469] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=319a93651f587a10d0525f516f07270131031e408fa0d137bd7755d163c7c0c4JmltdHM9MTc5NTU2NDgwMA&ptn=3&ver=2&hsh=4&fclid=192bebd3-8b10-60cc-01f1-f3ce8a3361d9&u=a1aHR0cDovL2dvLm1pY3Jvc29mdC5jb20vZndsaW5rLz9MaW5rSUQ9MjQ2MzM4&ntb=1
  - dialog "Quick Search"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import testData from '../../test-data/qa/testdata.json';
  3  | 
  4  | type TestData = {
  5  |     TestDataSet1: {
  6  |         Skill1: string,
  7  |         Skill2: string
  8  |     },
  9  |     TestDataSet2: {
  10 |         Skill1: string,
  11 |         Skill2: string
  12 |         
  13 |     },
  14 | }
  15 | const typedTestData = testData as TestData;
  16 | 
  17 | 
  18 | for (const dataSetName in typedTestData) {
  19 | 
  20 |     const skill = typedTestData[dataSetName as keyof TestData];
  21 | 
  22 |     test(`Data Driven Testing Using JSON file in playwright : ${skill.Skill2}`, { tag: ['@DataDrivenTesting'] }, async ({ page }) => {
  23 |     
  24 |     await page.goto('https://www.bing.com/');
  25 | 
  26 |     
  27 |     await page.locator('textarea[type="search"]').fill(skill.Skill1);
  28 |    await page.getByRole('button', { name: 'Search', exact: true }).click();
  29 | 
  30 |    await page.waitForLoadState('domcontentloaded');
  31 | 
  32 |    await page.getByRole('link', {
  33 |     name: skill.Skill2,
  34 |     exact: true
> 35 | }).first().click();
     |            ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  36 | 
  37 |      await expect(page).toHaveTitle(`${skill.Skill2} - Search`
  38 |     
  39 |      );
  40 |  });
  41 | }
```