# 🐍 Snake and Ladder Game 🪜

A modern, interactive Snake and Ladder game built with HTML, CSS, and JavaScript. Play against up to 3 other players!

## 🎮 Live Demo

**Play Now:** [https://venomblaster0110-design.github.io/snake-ladder](https://venomblaster0110-design.github.io/snake-ladder)

## 📋 Game Rules

- **Objective:** Be the first player to reach position 100
- **Players:** 4 players take turns rolling the dice
- **Movement:** Move forward by the number shown on the dice
- **Ladders:** Land on a ladder to climb up faster ⬆️
- **Snakes:** Land on a snake and slide down ⬇️
- **Exact Landing:** You must land exactly on 100 to win
- **Bonus Turn:** Rolling a 6 gives you another turn!

## ✨ Features

✅ **4-Player Gameplay** - Play with 3 friends or against AI  
✅ **Beautiful UI** - Modern gradient design with smooth animations  
✅ **Responsive Design** - Works perfectly on desktop and mobile  
✅ **Animated Dice** - Satisfying dice roll animations  
✅ **Snake & Ladder Indicators** - Visual icons show hazards and boosts  
✅ **Real-time Updates** - Instant feedback on player movements  
✅ **Start New Game** - Play multiple rounds without refreshing  
✅ **Sound Effects Ready** - Framework for audio integration  

## 🎯 Game Board Layout

- **10x10 Grid** = 100 squares
- **8 Ladders** to climb up
- **10 Snakes** to avoid
- **4 Different Colors** for each player

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Advanced styling, gradients, animations
- **Vanilla JavaScript** - OOP game logic, no dependencies
- **GitHub Pages** - Free hosting & deployment

## 📁 Project Structure

```
snake-ladder/
├── index.html       # Game interface
├── styles.css       # Styling & animations
├── script.js        # Game logic
└── README.md        # Documentation
```

## 🚀 Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions.

**Deployment Workflow:**
- Triggers on every push to `main` branch
- Automatic build and deployment
- Live at: https://venomblaster0110-design.github.io/snake-ladder

## 🎮 How to Play

1. Open the game link above
2. Player 1 clicks **"Roll Dice"**
3. The dice rolls automatically (1-6)
4. Move your piece forward by that amount
5. If you land on a ladder, climb up! 🪜
6. If you land on a snake, slide down! 🐍
7. Rolling a 6 gives you another turn!
8. First to reach 100 wins! 🏆

## 💻 Local Setup

1. Clone the repository:
```bash
git clone https://github.com/venomblaster0110-design/snake-ladder.git
```

2. Open `index.html` in your browser (no server needed!)

3. Start playing! 🎲

## 🔧 Customization

You can customize the game by editing:

- **Colors** - Modify `--player-*` variables in `styles.css`
- **Board Size** - Change `boardSize` in `script.js`
- **Snakes & Ladders** - Edit the `snakes` and `ladders` objects
- **Players** - Modify the `players` array in the constructor

## 📝 License

This project is open source and available under the MIT License.

## 👥 Contributors

- **Created by:** Shantanu (venomblaster0110-design)
- **Created with:** GitHub Copilot

## 🙏 Acknowledgments

Built with modern web technologies and best practices for a smooth gaming experience!

---

**Enjoy the game! 🎮🐍🪜🎲**
