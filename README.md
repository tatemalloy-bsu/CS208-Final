# CS208 Full Stack Final Project

## Downtown Donuts

- Name: Tate Malloy
- Repo: https://github.com/tatemalloy-bsu/CS208-Final

A practice website made for an imaginary donut shop.

This uses a "full-stack" of: 

- HTML (content)
- CSS (style)
- JS (scripting)
- Pug (assembling)
- MariaDB (long term dynamic storage)


## Setup Instructions

These steps are for a GitHub Codespace. (Which is what I used)

0. Open this repo in a Codespace (Code → Codespaces → Create codespace).

1. Install and start MariaDB (only once per Codespace):

       ./setup_scripts/install_db.sh

   Answer `n` to unix_socket authentication, `Y` to changing the root
   password (set it to `12345`), and `Y` to everything else.

2. Create the database and the comments table:

       sudo mysql -u root -p < setup_scripts/create_comments_table.sql

3. Install the packages and start the server:

       npm install
       npm start

4. Open port 3000 from the Ports tab.


## Design Decisions

I made the brand colors CSS variables with the header being dark green with saffron divider lines since that's what I saw on the style guide.

Comments I gave a saffron edge to parallel the divider and the message is in italics because its a quote from the customers.

For the menu I embedded the PDF onto the website and gave it a direct link incase it wouldn't render. (I've had that problem on my personal phone).

Timestamps I decided to have the database make them since the customers could hack it and put something crazy for their comments time. I don't know if it was really necessary but I thought it was a nice touch.

Mobile first is the way I made the website, since the client's email said "Mobile-friendliness is a top priority." Then I added desktop support after with a media query, which worked nicely.


## Edge Cases

### Server unreachable

I put fetch inside try/catch in `public/javascripts/comments.js`. If the server can't be reached, fetch throws an error and the catch shows "We couldn't reach the server. Please try again." under the form instead of the page breaking. Then the Post button turns back on so you can try again.

### Comment with only spaces

The server's `clean()` function in `routes/index.js` trims spaces off both ends, so that a comment that's only spaces becomes empty. The route then rejects it with a 400 and "Please enter your name and a comment.", which shows up under the form.

### Extremely long input

The server checks the length and rejects anything over 500 characters with a 400 and "Comments can be up to 500 characters." The database column is also `VARCHAR(500)`. I tested it with curl by trying to send a 10,000 character comment.

### Double-clicking Post

The button for posting comments gets disabled as soon as Post is pressed. This is so that a second click does nothing. If the comment saves, it stays disabled while the page reloads. It only turns back on if something went wrong.


## Challenges & Learnings

I kept forgetting to start the database every time I logged in or the Codespace went to sleep, which was silly. Restarting just the server didn't fix it, so now I run `sudo service mariadb start` before `npm start`.

The main challenge was trying to split the CSS up since I hate giant "god files". I got a bit stuck here and tried splitting my main CSS file up into many then having the main file @import all the other files. This caused weird flashing when I swapped between pages though? Eventually I just made my layout.pug import every CSS file individually which fixed the problem but I feel like for a big project that'd be a bit dumb.

For desktop, I have a really wide monitor and when I initially tried to add desktop support the header looked really weird with the logo on the very left corner and the navbar on the very top right. I decided to wrap the logo and links in an inner div (`.header-inner`) that's capped at 900px and centered the same as the main content. This is so that everything lines up.


## Citations

- CS208 full-stack starter code:
  https://github.com/shanep/CS208-full-stack
- Downtown Donuts brand guidelines and menu PDF (idk if we have to cite this but I'm doing it just incase).
- Google Fonts (Italianno, Montserrat): https://fonts.google.com
- Pug docs, template inheritance: https://pugjs.org/language/inheritance.html
- Express docs, routing: https://expressjs.com/en/guide/routing.html
- MDN Web Docs, <label> and Using the Fetch API (this was really handy!):
  https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label
  https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- Claude (Anthropic), https://claude.ai
  I used it as a tutor to walk me through routes, Pug, SQL, fetch, and CSS from earlier this semester. 
  Most of the code started as examples from it that I typed in
  myself, tested, and changed (f/example splitting the CSS into separate files).
  The regex that strips HTML tags, the curl test commands, and the cropped
  logo image came directly from it.


## Web Development in the age of AI

  This is a bit of a ramble/essay since I wasn't sure where else to put this.
  In the age of AI I've heard a lot about web-development specifically being replaced by AI.
  
  I tried using AI a bit more for this assignment, I found it handy to write a lot of "boilerplate" stuff and CSS for me but
  it definitely makes some really weird decisions? Like it tried to stick all the CSS in one big file together which was really
  unreadable to me as a human at first glance. Most my programming/development has been done in video games with the software
  "Godot" (https://godotengine.org/). It's *really* pushed to keep things maintainable and have "mono-scripts" as a convention
  where each script has a single job. I found that AI really sucks at this and kept trying to make unmaintainable black boxes
  that may have less lines but are genuinely really difficult to understand. It's like it adds more complexity than is needed.
  
  Overall, I don't really see web-developers going anywhere anytime soon since these AI agents can write a lot but what they
  write doesn't feel very scalable and it doesn't seem to really understand user experience or future developer experience very well.