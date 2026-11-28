# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\03_DataDrivenTestingUsingCSV_Test.spec.ts >> Data Driven Testing Using CSV file in playwright : API Testing by Testers Talk
- Location: tests\Chapter05\03_DataDrivenTestingUsingCSV_Test.spec.ts:20:5

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'API Testing by Testers Talk' }).first()
    - waiting for "https://www.bing.com/search?search=&q=API+Testing+by+Testers+Talk&form=QBLH&rdr=1&rdrig=AB7B39A95A43424DADCF2B2F134A1612" navigation to finish...
    - navigated to "https://www.bing.com/search?search=&q=API+Testing+by+Testers+Talk&form=QBLH&rdr=1&rdrig=AB7B39A95A43424DADCF2B2F134A1612"

```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - banner [ref=f4e2]:
    - button "Skip to content" [ref=f4e3] [cursor=pointer]
    - button "Accessibility Feedback" [ref=f4e6] [cursor=pointer]
    - generic [ref=f4e9]:
      - link [ref=f4e10] [cursor=pointer]:
        - /url: /?FORM=Z9FD1
        - heading "Back to Bing search" [level=1] [ref=f4e11]
      - search [ref=f4e12]:
        - generic [ref=f4e14] [cursor=pointer]
        - searchbox "Enter your search here - Search suggestions will show as you type" [ref=f4e17]: API Testing by Testers Talk
        - button "Search using an image" [ref=f4e20] [cursor=pointer]
        - button "Search" [ref=f4e22] [cursor=pointer]
        - status [ref=f4e24]
    - complementary "Account Rewards and Preferences" [ref=f4e25]:
      - button "Microsoft Rewards" [ref=f4e26] [cursor=pointer]:
        - generic [ref=f4e27]: "6"
      - link "Sign in" [ref=f4e43] [cursor=pointer]:
        - /url: javascript:void(0)
    - navigation "Search Filter" [ref=f4e45]:
      - list [ref=f4e46]:
        - listitem [ref=f4e47]:
          - link "All" [ref=f4e48] [cursor=pointer]:
            - /url: /?scope=web&FORM=HDRSC1
        - listitem [ref=f4e49]:
          - link "AI Mode" [ref=f4e50] [cursor=pointer]:
            - /url: /copilotsearch?q=API+Testing+by+Testers+Talk&FORM=CSSCOP
        - listitem [ref=f4e53]:
          - link "Images" [ref=f4e54] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=9b06803bd8fecb804c7cf4fad0b6adad2e35ee8dca2dd44910084448cf2624c6JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L2ltYWdlcy9zZWFyY2g_cT1BUEkrVGVzdGluZytieStUZXN0ZXJzK1RhbGsmRk9STT1IRFJTQzI&ntb=1
        - listitem [ref=f4e55]:
          - link "Videos" [ref=f4e56] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=6124fa7e9fac1479dc1b771b9522d010811c58ad6cb30f3ba1a595a3b696f075JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3ZpZGVvcy9zZWFyY2g_cT1BUEkrVGVzdGluZytieStUZXN0ZXJzK1RhbGsmRk9STT1IRFJTQzM&ntb=1
        - listitem [ref=f4e57]:
          - link "Maps" [ref=f4e58] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=dd4f3f34edf7d26e00987c19531dca6e1ed726a3f66502446d6bacbd446c204fJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L21hcHM_cT1BUEkrVGVzdGluZytieStUZXN0ZXJzK1RhbGsmRk9STT1IRFJTQzQ&ntb=1
        - listitem [ref=f4e59]:
          - link "News" [ref=f4e60] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=203b5fab4adfb68c71b57404b477588d0f7872830e4fee428d713c73852fed40JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L25ld3Mvc2VhcmNoP3E9QVBJK1Rlc3RpbmcrYnkrVGVzdGVycytUYWxrJkZPUk09SERSU0M2&ntb=1
        - listitem [ref=f4e61]:
          - button "More" [ref=f4e62] [cursor=pointer]
  - generic [ref=f4e66]:
    - main "Search Results" [ref=f4e67]:
      - generic [ref=f4e68]: 50 results
      - list [ref=f4e70]:
        - listitem [ref=f4e71]:
          - link "mit.edu" [ref=f4e73] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=cc826b3958af16e906941dbc854dd9d111d34c8b6e79356b7f8be05d46d11a18JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUv&ntb=1
            - img "Global web icon" [ref=f4e77]
            - generic [ref=f4e78]:
              - generic [ref=f4e79]: mit.edu
              - generic [ref=f4e80]: https://scratch.mit.edu
          - heading [level=2] [ref=f4e83]:
            - link "Scratch - Imagine, Program, Share" [ref=f4e84] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=cc826b3958af16e906941dbc854dd9d111d34c8b6e79356b7f8be05d46d11a18JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUv&ntb=1
          - paragraph [ref=f4e86]:
            - text: Scratch is a free programming language and online community where you can create your own interactive stories, games, and …
            - link "Read more" [ref=f4e87] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=cc826b3958af16e906941dbc854dd9d111d34c8b6e79356b7f8be05d46d11a18JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUv&ntb=1
        - listitem [ref=f4e88]:
          - link "mit.edu" [ref=f4e90] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=12337ebd71c3b202c413dfc95b128875baa08f3bdd78b7cd8a7d8e2c8ea3b56dJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvZ3JpZmZwYXRjaC8&ntb=1
            - img "Global web icon" [ref=f4e94]
            - generic [ref=f4e95]:
              - generic [ref=f4e96]: mit.edu
              - generic [ref=f4e97]: https://scratch.mit.edu › users › griffpatch
          - heading [level=2] [ref=f4e100]:
            - link "griffpatch on Scratch" [ref=f4e101] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=12337ebd71c3b202c413dfc95b128875baa08f3bdd78b7cd8a7d8e2c8ea3b56dJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvZ3JpZmZwYXRjaC8&ntb=1
          - paragraph [ref=f4e103]: Make games, stories and interactive art with Scratch. (scratch.mit.edu)
        - listitem [ref=f4e104]:
          - link "mit.edu" [ref=f4e106] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=c6dbb7a87d065a555bc860ae0260701a4149b980a385a3d18455971a48245667JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9sYWIuc2NyYXRjaC5taXQuZWR1Lw&ntb=1
            - img "Global web icon" [ref=f4e110]
            - generic [ref=f4e111]:
              - generic [ref=f4e112]: mit.edu
              - generic [ref=f4e113]: https://lab.scratch.mit.edu
          - heading [level=2] [ref=f4e116]:
            - link "Scratch Lab" [ref=f4e117] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=c6dbb7a87d065a555bc860ae0260701a4149b980a385a3d18455971a48245667JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9sYWIuc2NyYXRjaC5taXQuZWR1Lw&ntb=1
          - paragraph [ref=f4e119]:
            - text: Can I upload Scratch Lab projects to my regular Scratch account? No. You cannot upload Scratch Lab projects to your regular …
            - link "Read more" [ref=f4e120] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=c6dbb7a87d065a555bc860ae0260701a4149b980a385a3d18455971a48245667JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9sYWIuc2NyYXRjaC5taXQuZWR1Lw&ntb=1
        - listitem [ref=f4e121]:
          - link "mit.edu" [ref=f4e123] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=31bbf0af8e27cee1be14701b59d6eaef7ba71a9a9aae41864ef60e194bb3bcfbJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvYXdlc29tZWFsODIv&ntb=1
            - img "Global web icon" [ref=f4e127]
            - generic [ref=f4e128]:
              - generic [ref=f4e129]: mit.edu
              - generic [ref=f4e130]: https://scratch.mit.edu › users
          - heading [level=2] [ref=f4e133]:
            - link "awesomeal82 on Scratch" [ref=f4e134] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=31bbf0af8e27cee1be14701b59d6eaef7ba71a9a9aae41864ef60e194bb3bcfbJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvYXdlc29tZWFsODIv&ntb=1
          - paragraph [ref=f4e136]: Make games, stories and interactive art with Scratch. (scratch.mit.edu)
        - listitem [ref=f4e137]:
          - link "mit.edu" [ref=f4e139] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=7af877841312daa3d5744e2034acc088c921f5be6d0461ada8d896de196bfc5bJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvc2NyYXRjaGNhdC8&ntb=1
            - img "Global web icon" [ref=f4e143]
            - generic [ref=f4e144]:
              - generic [ref=f4e145]: mit.edu
              - generic [ref=f4e146]: https://scratch.mit.edu › users › scratchcat
          - heading [level=2] [ref=f4e149]:
            - link "ScratchCat on Scratch" [ref=f4e150] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=7af877841312daa3d5744e2034acc088c921f5be6d0461ada8d896de196bfc5bJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvc2NyYXRjaGNhdC8&ntb=1
          - paragraph [ref=f4e152]: Make games, stories and interactive art with Scratch. (scratch.mit.edu)
        - listitem [ref=f4e153]:
          - link "mit.edu" [ref=f4e155] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=78adf40b9dc981d076beecbcc08b22a520228813bdf11fbabbffcbad982fd56cJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvZG93bmxvYWQvc2NyYXRjaDI&ntb=1
            - img "Global web icon" [ref=f4e159]
            - generic [ref=f4e160]:
              - generic [ref=f4e161]: mit.edu
              - generic [ref=f4e162]: https://scratch.mit.edu › download
          - heading [level=2] [ref=f4e165]:
            - link "Scratch - Scratch 2.0" [ref=f4e166] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=78adf40b9dc981d076beecbcc08b22a520228813bdf11fbabbffcbad982fd56cJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvZG93bmxvYWQvc2NyYXRjaDI&ntb=1
          - paragraph [ref=f4e168]:
            - text: Scratch is a free programming language and online community where you can create your own interactive stories, games, and …
            - link "Read more" [ref=f4e169] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=78adf40b9dc981d076beecbcc08b22a520228813bdf11fbabbffcbad982fd56cJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvZG93bmxvYWQvc2NyYXRjaDI&ntb=1
        - listitem [ref=f4e170]:
          - link "mit.edu" [ref=f4e172] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=d4408e1da6f9f24d891d68a85369113847f9402b0b1bccb190eb2335cb09457fJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvWVdEMTgwNzIyMDEv&ntb=1
            - img "Global web icon" [ref=f4e176]
            - generic [ref=f4e177]:
              - generic [ref=f4e178]: mit.edu
              - generic [ref=f4e179]: https://scratch.mit.edu › users
          - heading [level=2] [ref=f4e182]:
            - link "YWD18072201 on Scratch" [ref=f4e183] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=d4408e1da6f9f24d891d68a85369113847f9402b0b1bccb190eb2335cb09457fJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvWVdEMTgwNzIyMDEv&ntb=1
          - paragraph [ref=f4e185]: Make games, stories and interactive art with Scratch. (scratch.mit.edu)
        - listitem [ref=f4e186]:
          - link "mit.edu" [ref=f4e188] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=8f418d22b808d7b1f08e2981e3fc09b73bb2d58cbee4db968223dbea7dcf4ca2JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvam9pbg&ntb=1
            - img "Global web icon" [ref=f4e192]
            - generic [ref=f4e193]:
              - generic [ref=f4e194]: mit.edu
              - generic [ref=f4e195]: https://scratch.mit.edu › join
          - heading [level=2] [ref=f4e198]:
            - link "Scratch - Join Scratch" [ref=f4e199] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=8f418d22b808d7b1f08e2981e3fc09b73bb2d58cbee4db968223dbea7dcf4ca2JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvam9pbg&ntb=1
          - paragraph [ref=f4e201]:
            - text: Scratch is a free programming language and online community where you can create your own interactive stories, games, and …
            - link "Read more" [ref=f4e202] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=8f418d22b808d7b1f08e2981e3fc09b73bb2d58cbee4db968223dbea7dcf4ca2JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvam9pbg&ntb=1
        - listitem [ref=f4e203]:
          - link "mit.edu" [ref=f4e205] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=b34355b6cb806e30aff980e02c6e84274cfba1bd4c7762a2e7c4d059a8251faeJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvcHJvamVjdHMvNjY5OTAzNzQvc3R1ZGlvcy8&ntb=1
            - img "Global web icon" [ref=f4e209]
            - generic [ref=f4e210]:
              - generic [ref=f4e211]: mit.edu
              - generic [ref=f4e212]: https://scratch.mit.edu › projects › studios
          - heading [level=2] [ref=f4e215]:
            - link "Five Nights At Scratch - Studios" [ref=f4e216] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=b34355b6cb806e30aff980e02c6e84274cfba1bd4c7762a2e7c4d059a8251faeJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvcHJvamVjdHMvNjY5OTAzNzQvc3R1ZGlvcy8&ntb=1
          - paragraph [ref=f4e218]:
            - text: FIVE NIGHTS AT SCRATCH'S STUDIO Best Of FNaF Fan Games Our shared projects or favorites Five Nights At Kirby's Jeff nyan …
            - link "Read more" [ref=f4e219] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=b34355b6cb806e30aff980e02c6e84274cfba1bd4c7762a2e7c4d059a8251faeJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvcHJvamVjdHMvNjY5OTAzNzQvc3R1ZGlvcy8&ntb=1
        - listitem [ref=f4e220]:
          - link "mit.edu" [ref=f4e222] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=99d9dcdf7d89e37960a949406d8c6860f4658cab7a3c42f8a1dfe323eef5c212JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvbXlzaW5naW5tb25zdGVycy8&ntb=1
            - img "Global web icon" [ref=f4e226]
            - generic [ref=f4e227]:
              - generic [ref=f4e228]: mit.edu
              - generic [ref=f4e229]: https://scratch.mit.edu › users › mysinginmonsters
          - heading [level=2] [ref=f4e232]:
            - link "mysinginmonsters on Scratch" [ref=f4e233] [cursor=pointer]:
              - /url: https://www.bing.com/ck/a?!&&p=99d9dcdf7d89e37960a949406d8c6860f4658cab7a3c42f8a1dfe323eef5c212JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cHM6Ly9zY3JhdGNoLm1pdC5lZHUvdXNlcnMvbXlzaW5naW5tb25zdGVycy8&ntb=1
          - paragraph [ref=f4e235]: Make games, stories and interactive art with Scratch. (scratch.mit.edu)
        - listitem [ref=f4e236]:
          - generic [ref=f4e237]:
            - heading "Searches you might like" [level=2] [ref=f4e238]
            - list [ref=f4e239]:
              - listitem [ref=f4e240]:
                - link [ref=f4e241] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=394ce3bc9d6699297ca2a257df011e3d07ec15f4877152352c6112e69df65af3JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPXVzZXIlMjB0ZXN0aW5nJkZPUk09Qk1RUzAx&ntb=1
                  - generic [ref=f4e243]:
                    - strong [ref=f4e244]: user
                    - text: testing
              - listitem [ref=f4e245]:
                - link [ref=f4e246] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=64ab8dbdaa1a9614727771dddf14b29605e6cc14bd8087d4b5f8b3cb025def6aJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPWFwaSUyMHRlc3RpbmclMjB0b29scyZGT1JNPUJNUVMwMg&ntb=1
                  - generic [ref=f4e248]:
                    - text: api testing
                    - strong [ref=f4e249]: tools
              - listitem [ref=f4e250]:
                - link [ref=f4e251] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=5afccb67e86af1536462c47624113c16cd068ead33d0a673fe14b9c3fd1946f7JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPWFwaSUyMGF1dG9tYXRpb24lMjB0ZXN0aW5nJkZPUk09Qk1RUzAz&ntb=1
                  - generic [ref=f4e253]:
                    - text: api
                    - strong [ref=f4e254]: automation
                    - text: testing
              - listitem [ref=f4e255]:
                - link [ref=f4e256] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=7e4a8a416f5bf3c9c985e095e98bf1ceb53acc9f8cfff583b1716d0b7381946bJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPWFwaSUyMHRlc3RpbmclMjBpbnRlcnZpZXclMjBxdWVzdGlvbnMmRk9STT1CTVFTMDQ&ntb=1
                  - generic [ref=f4e258]:
                    - text: api testing
                    - strong [ref=f4e259]: interview
                    - strong [ref=f4e260]: questions
              - listitem [ref=f4e261]:
                - link [ref=f4e262] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=6fe0957efe1de86f419214a5d47bb0432df5155e71299bcbd45338838153b873JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPXRlc3QlMjBhcGkmRk9STT1CTVFTMDU&ntb=1
                  - generic [ref=f4e264]:
                    - strong [ref=f4e265]: test
                    - text: api
              - listitem [ref=f4e266]:
                - link [ref=f4e267] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=68201ca22e7b9f5f20d0217edaa05f7b9f8148847e1de90d3f34ca8f3fa1386eJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPWFwaSUyMGZvciUyMHRlc3RpbmcmRk9STT1CTVFTMDY&ntb=1
                  - generic [ref=f4e269]:
                    - text: api
                    - strong [ref=f4e270]: for
                    - text: testing
              - listitem [ref=f4e271]:
                - link [ref=f4e272] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=8266ceb159c45c08362128a4b31339e9d3c3c44dea140929dec0ee3e491dc35fJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPWFwaSUyMHRlc3RpbmclMjB3ZWJzaXRlJkZPUk09Qk1RUzA3&ntb=1
                  - generic [ref=f4e274]:
                    - text: api testing
                    - strong [ref=f4e275]: website
              - listitem [ref=f4e276]:
                - link [ref=f4e277] [cursor=pointer]:
                  - /url: https://www.bing.com/ck/a?!&&p=aaf60f314133c6c83792e585e5c59c9a923174faa2c39aa75747e38bee72d321JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1L3NlYXJjaD9xPXBvc3RtYW4lMjBhcGklMjB0ZXN0aW5nJkZPUk09Qk1RUzA4&ntb=1
                  - generic [ref=f4e279]:
                    - strong [ref=f4e280]: postman
                    - text: api testing
        - listitem [ref=f4e281]:
          - navigation "More results for API Testing by Testers Talk" [ref=f4e282]:
            - list [ref=f4e283]:
              - listitem [ref=f4e284]:
                - generic "Page 1" [ref=f4e285]: "1"
              - listitem [ref=f4e286]:
                - link "Page 2" [ref=f4e287] [cursor=pointer]:
                  - /url: /search?search=&q=API+Testing+by+Testers+Talk&rdr=1&rdrig=AB7B39A95A43424DADCF2B2F134A1612&FPIG=BB2EDCC0546E462AB4A4791678F53795&first=11&FORM=PERE
                  - text: "2"
              - listitem [ref=f4e288]:
                - link "Page 3" [ref=f4e289] [cursor=pointer]:
                  - /url: /search?search=&q=API+Testing+by+Testers+Talk&rdr=1&rdrig=AB7B39A95A43424DADCF2B2F134A1612&FPIG=BB2EDCC0546E462AB4A4791678F53795&first=21&FORM=PERE1
                  - text: "3"
              - listitem [ref=f4e290]:
                - link "Next page" [ref=f4e291] [cursor=pointer]:
                  - /url: /search?search=&q=API+Testing+by+Testers+Talk&rdr=1&rdrig=AB7B39A95A43424DADCF2B2F134A1612&FPIG=BB2EDCC0546E462AB4A4791678F53795&first=11&FORM=PORE
    - complementary "Additional Results" [ref=f4e292]:
      - list
    - complementary "Explore More"
  - contentinfo [ref=f4e293]:
    - generic [ref=f4e294]:
      - list:
        - listitem [ref=f4e295]:
          - link "Privacy" [ref=f4e296] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=ce1f1f7bfe5464194381374f07c8a9c96e8ec126b7ec77ba5ce4b7d542928333JmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cDovL2dvLm1pY3Jvc29mdC5jb20vZndsaW5rLz9MaW5rSWQ9NTIxODM5&ntb=1
        - listitem [ref=f4e297]:
          - link "Terms" [ref=f4e298] [cursor=pointer]:
            - /url: https://www.bing.com/ck/a?!&&p=4fd44a7ccbac79c792f3ed6c199616383f6c21ab56b94b3e9fb9b999f51c5bbfJmltdHM9MTc5NTczNzYwMA&ptn=3&ver=2&hsh=4&fclid=28dabb78-a6b3-602a-198c-a366a79461d4&u=a1aHR0cDovL2dvLm1pY3Jvc29mdC5jb20vZndsaW5rLz9MaW5rSUQ9MjQ2MzM4&ntb=1
  - dialog "Quick Search"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { parse } from 'csv-parse/sync';
  3  | import fs from 'fs';
  4  | import path from 'path';    
  5  | 
  6  | type TestRecords = {
  7  |     Skill1: string,
  8  |     Skill2: string
  9  | }
  10 | 
  11 | const records = parse(fs.readFileSync(path.join(__dirname, '../../test-data/qa/testdata.csv')), {
  12 |     columns: true,
  13 |     skip_empty_lines: true
  14 | }) as TestRecords[];
  15 | 
  16 | for (const record of records) {
  17 | 
  18 |    
  19 | 
  20 |     test(`Data Driven Testing Using CSV file in playwright : ${record.Skill2}`, { tag: ['@DataDrivenTesting'] }, async ({ page }) => {
  21 |     
  22 |     await page.goto('https://www.bing.com/');
  23 | 
  24 |     
  25 |     await page.locator('textarea[type="search"]').fill(record.Skill2);
  26 |    await page.getByRole('button', { name: 'Search', exact: true }).click();
  27 | 
  28 |    await page.waitForLoadState('domcontentloaded');
  29 | 
  30 |    await page.getByRole('link', {
  31 |     name: record.Skill2,
  32 |     
> 33 | }).first().click();
     |            ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  34 | 
  35 |      await expect(page).toHaveTitle(`${record.Skill2} - Search`
  36 |     
  37 |      );
  38 |  });
  39 | }
```