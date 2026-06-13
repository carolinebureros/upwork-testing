Google Drive: https://drive.google.com/file/d/1NR0AC5T3WTmklDnUTUz8_clLJUC5xias/view?usp=sharing

Challenges:

During Manual Test:
1. Clicking Skip Button during Onboard with the Questionnaires, it does allow the User to Skip and the Modal continues to be displays. Also, tried to answer all surveys and the modal still doesn't Exit. For me to navigate outside of the Modal, I had to change the URL manually.

2. Selecting an Option from the survey I created doesn't respond during selection. However, I was able to select after some time.

3. The project I created isn't in the List of my AI Projects.


During Automation:
1. Prompting or creating successful Login for the website deals with another domain (google) if manual Login is skipped. Also, the Manual Login requires a Pin that is sent to the registered email address, which is another domain outside of the website that is being tested

2. During the login test using Cypress, the e2e failed due to timing issue as the assertion expects something yet it have the reached the timeout. Probably fix is extending the wait time in the test files.