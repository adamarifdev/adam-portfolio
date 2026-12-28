export const projects = [
  {
    slug:"jamesalgo", title:"JamesAlgo", kind:"james", action:"Replay delivery",
    summary:"I built a service that sends the same gold-market signal to a web dashboard and connected phones.",
    tech:"Next.js · Supabase · Render · Vercel",
    heading:"What changes between publish and delivery?",
    demo:"Replay a notification", label:"Private platform · Public simulation",
    story:[
      ["One decision, many screens","I wanted a member opening a second device to see the same signal. I moved the analysis into a shared background service. It records one result, which the dashboard and notifications can both use."],
      ["Testing the gap","A quote can change while a notification travels. I compare the publication timestamp with the next available quote at different delays. Keeping that replay separate from the live worker lets me test delivery without sending anything to members."],
    ]
  },
  {
    slug:"james-admin-ai", title:"James Admin AI", kind:"admin", action:"Try the inbox",
    summary:"I kept answering the same support questions. I built a Telegram inbox that groups unanswered messages and lets me check each reply.",
    tech:"Telegram · Supabase · Netlify",
    heading:"Which conversations still need a reply?",
    demo:"Try the inbox",label:"Private tool · Sample inbox",
    story:[
      ["The message that counts","Searching the entire chat history brought back questions I’d already answered. I based selection on the latest message in each conversation and excluded chats where the last reply came from support."],
      ["A deliberate review step","I kept matching and replying separate. I can check the recipients and edit a saved response before sending. The demo uses fictional messages and compares text after removing differences in capitalization and ending punctuation."],
    ]
  },
  {
    slug:"trio",title:"TRIO+",kind:"trio",action:"Play a round",
    summary:"Five party games on one phone. I designed the handoff between players to keep secret answers hidden until the reveal.",
    tech:"Progressive web app · Game logic",
    heading:"How do three friends share one screen?",
    demo:"Play Mind Reader",label:"Party game · Three players",
    story:[
      ["The phone changes hands","I wanted friends to play without creating accounts or downloading an app on every phone. That left a problem. The next player could see the previous player’s answer."],
      ["Hiding the choice","I split each turn into a handoff and a choice. As soon as someone picks, a neutral screen replaces the options. Only the reveal shows all three answers. The full app keeps a shared leaderboard across games and supports offline play."],
    ]
  },
  {
    slug:"bspwm",title:"bspwm dotfiles",kind:"linux",action:"Try shortcuts",
    summary:"I configured Linux Mint so I can launch a terminal and move between windows without reaching for the mouse.",
    tech:"Shell · bspwm · Polybar · sxhkd",
    heading:"Can I navigate my desktop by muscle memory?",
    demo:"Move between terminals",label:"Open source · Linux Mint",
    story:[
      ["Splitting the work","I use bspwm to arrange windows, sxhkd to map key presses to commands, and Polybar for workspace information. That separation lets me change a shortcut without changing the layout."],
      ["A consistent direction","Super + Enter launches Kitty. For focus I mapped H, J, K and L to left, down, up and right. The demo uses the same directions in a four-terminal layout and leaves the Super key to your operating system."],
    ]
  }
] as const;
