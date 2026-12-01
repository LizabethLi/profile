# OpenClaw Infrastructure: Turning My Mac mini into an Always-On, Headless OpenClaw Host

I started experimenting with OpenClaw in January, initially deploying it directly on Railway. After using it for a while, though, I felt I was not getting the most out of it, and it did not work very smoothly with the Apple devices at home. I happened to qualify for a government purchase subsidy before the New Year, so I bought a Mac mini with the idea of making it my own little AI host.

Once I brought it home, I ran into a very practical issue: getting a dedicated monitor for it would take up space and felt somewhat wasteful. Most of the time, I just wanted it to sit quietly as a host that I could connect to remotely whenever needed.

An important prerequisite comes first: it cannot be headless from the very first second. You need to complete the initial setup and configure the network and remote-access entry points before it can run without a display over the long term.

My approach was therefore to configure all the necessary services while a display was available, including remote access, network settings, and a saved connection to my home Wi-Fi. Once I took it home, it could connect to the network automatically at startup, and I could take control of the Mac mini using only my MacBook.

There is another common scenario: you may want to connect not only from the same network at home, but also to your home Mac mini while you are out. I have included the corresponding configuration for that as well.

## The End State You Want

First, on the same home network, you should be able to do two things:

- See the Mac mini’s desktop by connecting to `vnc://liz-mini.local` from the MacBook.
- Get a command-line rescue connection using `ssh 用户名@liz-mini.local` in the MacBook’s terminal.

As long as both work, the Mac mini can run headless over the long term.

**If you also want to connect to your home Mac mini while away, the end state becomes:**

- **`ssh 用户名@<macmini 的 100.x 地址>`**
- **`vnc://<macmini 的 100.x 地址>`**

**The 100.x address is the private address Tailscale assigns to each device. It does not change when you switch Wi-Fi networks.**

The result is that you can use **Screen Sharing** directly on your main **MacBook** to control the Mac mini remotely whenever needed. **You no longer need a separate monitor, mouse, or keyboard for the Mac mini.** It can simply remain a small, quietly running host.

![A MacBook remotely controlling a Mac mini through Screen Sharing](/assets/blog/openclaw-mac-mini-infrastructure/remote-desktop.jpg)

## 01 · Do the Initial Setup First

The location does not matter: an Apple Store, your office, a friend’s home, or your TV at home will do. The point is to have a screen available while you complete the key settings.

### Step 1. Complete the First-Boot Setup

Go through the setup assistant on the new machine and create your local account.  
Screen Sharing and SSH will later use this account for authorization.

### Step 2. Connect to a Network Once

I recommend using a phone hotspot for this step, because it does not depend on the network available at your location.  
Once connected, continue with the following settings.

### Step 3. Give the Mac mini a Memorable Name

Go to System Settings → General → About → Name.  
I suggest a name using lowercase English letters, such as `liz-mini`.  
You can then connect using `liz-mini.local`, without having to remember an IP address.

### Step 4. Enable Screen Sharing

Go to System Settings → General → Sharing, and turn on Screen Sharing.  
Click the “i” on the right. I recommend these settings:

- Allow access for: Only these users.
- Add your own account.
- Permissions: Observe and Control.
- Keep “Anyone may request permission to control screen” disabled.

![Enabling Screen Sharing and Remote Login in macOS settings](/assets/blog/openclaw-mac-mini-infrastructure/sharing-settings.jpg)

![Adding an allowed user in Screen Sharing settings](/assets/blog/openclaw-mac-mini-infrastructure/sharing-permissions.jpg)

### Step 5. Enable SSH—Optional

Go to System Settings → General → Sharing, and enable Remote Login.  
Again, I recommend:

- Allow access for: Only these users.
- Add only your own account.

If Screen Sharing occasionally fails to connect, SSH is your lifeline.

Remember the username, because you will need it on the MacBook later. In the Mac mini’s terminal, enter:

BASH

```
whoami
```

The output is the username for SSH.

### Step 6. Add Your Home Wi-Fi in Advance and Enable Auto-Join

This step is crucial.  
Enter your home Wi-Fi name and password, and make sure System Settings shows that it will join automatically.

### Step 7. Prevent the Headless Machine from Sleeping and Becoming Unreachable

On many systems, you may find that the energy-saving settings are hard to locate, so I configure them directly in the terminal:

BASH

```
sudo pmset -a sleep 0 disksleep 0 displaysleep 30sudo pmset -a womp 1sudo pmset -a autorestart 1sudo pmset -a powernap 0
```

The meaning is straightforward:

- Do not sleep automatically.
- Allow wake-on-network access.
- Start automatically when power returns after an outage.
- Disable Power Nap to reduce unexpected behavior.

Check whether the settings took effect:

BASH

```
pmset -g
```

## 02 · How to Use It at Home

When you get home, you only need to do two things:

1. Power on the Mac mini and wait 1 to 2 minutes.
2. Connect the MacBook to the same home Wi-Fi.

Then connect.

### Method 1. View the Mac mini’s Desktop with Screen Sharing

On the MacBook:

- Open Screen Sharing through Spotlight: press Command + Space, type “Screen Sharing,” and open the app.
- Enter `vnc://liz-mini.local`.
- Enter the Mac mini’s username and password in the dialog. Once connected, the window that appears is the Mac mini’s desktop.

![Connecting to the Mac mini on the local network using vnc://liz-mini.local](/assets/blog/openclaw-mac-mini-infrastructure/local-connection.png)

If `.local` does not connect, use the IP address instead: `vnc://192.168.x.x`.

### Method 2. Connect with SSH

In the MacBook’s terminal, enter:

BASH

```
ssh 用户名@liz-mini.local
```

## 03 · Connect to Your Home Mac mini While You Are Out

**So far, we have covered headless access on the same local network: the MacBook and Mac mini are connected to the same Wi-Fi, using `liz-mini.local`. But if you often work away from home, you will probably run into the following problem.**

I am out, my MacBook is connected to another Wi-Fi network or a phone hotspot, and my Mac mini is at home on my home Wi-Fi. The public IP addresses and local subnets are different, so naturally `.local` no longer works.

What I want is to connect to my home Mac mini from any network, as long as I have internet access. Ideally, access should also be one-way: the MacBook can access the Mac mini, but the Mac mini should not access my MacBook in reverse. The Mac mini will become my OpenClaw testing ground, and I do not want any risk spreading to my main MacBook. OpenClaw is my little pet, and the Mac mini is my OpenClaw’s little pet =)

### Step 1. Install Tailscale and Sign In on Both the MacBook and Mac mini

**Download and install Tailscale from its official website**, then sign in.

BASH

```
tailscale uptailscale status --selftailscale ip -4
```

### Step 2. Confirm That the Two Machines Can See Each Other

If both devices are on the same tailnet, the output will show both device names and their 100.x addresses, something like this:

```
100.***.***.**  liz-mini     you@      macOS   active; direct ***100.***.***.**  liz-macbook  you@      macOS   -
```

You mainly need to check:

- Both `liz-mini` and `liz-macbook` appear in the list.
- Both lines have a Tailscale IP beginning with `100.`.

### Step 3. Connect to Your Home Mac mini from Outside

First, find the Mac mini’s 100.x address from your MacBook:

BASH

```
tailscale status
```

To use Screen Sharing from the MacBook, run this on the MacBook:

BASH

```
open "vnc://<macmini_100x_IP>"
```

**This assumes that you already enabled Screen Sharing during the initial setup in Part 1.**

![Connecting to the Mac mini in Screen Sharing using its Tailscale address](/assets/blog/openclaw-mac-mini-infrastructure/tailscale-connection.png)

You can also access the Mac mini using SSH:

BASH

```
ssh <macmini用户名>@<macmini_100x_IP>
```

### Step 4. Basic Tailscale Security Settings

Tailscale is convenient, but there is a prerequisite to keep in mind: devices in the same tailnet can access one another. If you impose no restrictions, an experimental machine such as the Mac mini could reach back into your main computer.

**The MacBook should be able to control the Mac mini remotely, while the Mac mini should not access the MacBook in reverse.**

Start with the following basic configuration.

#### 1) Turn On “Shields Up” on the MacBook

Run this in the MacBook’s terminal:

```
tailscale set --shields-up=true
```

Think of this as closing the MacBook’s door first, reducing the opportunities for other devices to initiate connections to it.

If you later want to temporarily restore inbound access:

```
tailscale set --shields-up=false
```

#### 2) Turn Off Sharing Services You Do Not Need on the MacBook

Go to System Settings → General → Sharing, and turn off sharing services you do not need, such as File Sharing or Remote Management. The principle is: **the main computer initiates connections rather than exposing itself to incoming ones.**

#### 3) Enable Only Necessary Services on the Mac mini—the Settings from Steps 4 and 5 in Part 1

Go to System Settings → General → Sharing, and enable only what you actually need:

- Remote Login—SSH, on port 22.
- Screen Sharing—VNC, on port 5900, enabled as needed.

Then open each service’s settings, change “Allow access for” to **Only these users**, and keep only your own account.

#### 4) Enable Two-Factor Authentication—2FA—for Your Tailscale Account

This is a baseline measure against account theft. A secure account is the foundation of a secure tailnet.

After these 4 steps, you have a usable basic security setup:

- You can control the Mac mini from the MacBook.
- The MacBook is more closed off by default and less exposed to reverse access.
- The Mac mini exposes only the necessary entry points, keeping risk more manageable.

If you want to go further later, configure Tailscale access rules—ACLs—for more granular control over who can access whom.

## 05 · Common Pitfalls

1. **The Mac mini has never connected to your home Wi-Fi.**  
   It will not connect automatically when you take it home, so you will not be able to find it remotely.  
   Add the Wi-Fi network in advance, or use a TV over HDMI as a temporary rescue option.
2. **The IP address changes.**  
   IP addresses change when you switch networks. That is why I recommend `liz-mini.local` on the same network, and Tailscale’s 100.x address when away from home.
3. **The machine falls asleep and becomes unreachable.**  
   Remember to configure it not to sleep. The worst situation with a headless machine is being unable to see it or wake it up.

## 06 · My Workflow at a Glance

At home, on the same network:  
`vnc://liz-mini.local`  
`ssh 用户名@liz-mini.local`

Away from home:  
`vnc://<macmini 的 100.x 地址>`  
`ssh 用户名@<macmini 的 100.x 地址>`

No monitor, mouse, or keyboard at all: the Mac mini can quietly run OpenClaw tasks as a small host. Even when I am out, I can direct it remotely whenever I need—and I am the only one who can do so!
