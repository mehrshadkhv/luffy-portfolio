import type { Project, SideProject } from './types';
import { FiActivity, FiBarChart2, FiDivideSquare, FiGrid, FiHelpCircle, FiMusic, FiScissors, FiTrendingUp } from 'react-icons/fi';
import ticTacToe from './assets/projects/tictactoe.jpg';
import quizQueen from './assets/projects/quiz-queen.jpg';
import cryptoBazzar from './assets/projects/crypto-bazzar.jpg';
import bmiCalculator from './assets/projects/bmi-calculator.jpg';
import calculator from './assets/projects/calculator-application.jpg';
import drumMusic from './assets/projects/drum-music.jpg';
import signalVip from './assets/projects/signal-vip.jpg';
import rockPaperScissors from './assets/projects/rock-paper-scissors.jpg';

// Curated public repositories only. Neither the listings nor their screenshots need GitHub at runtime.
export const githubProjects: Project[] = [
  {
    id: 'project-tictactoe', name: 'TicTacToe', iconComponent: FiGrid, iconBgColor: 'bg-indigo-600',
    description: 'A two-player tic-tac-toe game that keeps score across rounds on a shared device.',
    projectType: 'Mobile Game', technologies: ['Flutter', 'Dart'],
    overview: 'Two players take turns placing X and O on a 3×3 board. The game detects wins and draws. Play Again clears the board without losing the score; a separate reset starts a fresh match.',
    images: [ticTacToe], repoLink: 'https://github.com/mehrshadkhv/TicTacToe',
  },
  {
    id: 'project-quiz-queen', name: 'Quiz Queen', iconComponent: FiHelpCircle, iconBgColor: 'bg-violet-600',
    description: 'A Persian general-knowledge quiz with ten illustrated multiple-choice questions.',
    projectType: 'Quiz App', technologies: ['Flutter', 'Dart', 'Material Design'],
    overview: 'Each question pairs an image with four possible answers. After the last question, the results screen shows how many answers were correct and lets the player start over.',
    images: [quizQueen], repoLink: 'https://github.com/mehrshadkhv/Quiz_Queen',
  },
  {
    id: 'project-crypto-bazzar', name: 'Crypto Bazzar', iconComponent: FiTrendingUp, iconBgColor: 'bg-emerald-700',
    description: 'A Persian-language interface for searching cryptocurrencies and comparing prices and 24-hour changes.',
    projectType: 'Market Data App', technologies: ['Flutter', 'Dart', 'Dio'],
    overview: 'The list pairs each coin’s rank and USD price with its color-coded daily change. It supports name search and pull-to-refresh. The repository uses placeholder API URLs; a compatible market-data endpoint must be configured to load prices.',
    images: [cryptoBazzar], repoLink: 'https://github.com/mehrshadkhv/crypto-bazzar',
  },
  {
    id: 'project-bmi-calculator', name: 'BMI Calculator', iconComponent: FiActivity, iconBgColor: 'bg-cyan-700',
    description: 'A single-screen Persian calculator for estimating body mass index from height and weight.',
    projectType: 'Mobile Utility', technologies: ['Flutter', 'Dart', 'HexColor'],
    overview: 'The calculator shows the result to two decimal places alongside a Persian weight-category label. A visual indicator changes with the result so the category is easy to spot.',
    images: [bmiCalculator], repoLink: 'https://github.com/mehrshadkhv/BMI_Calculator',
  },
  {
    id: 'project-calculator-application', name: 'Flutter Calculator', iconComponent: FiDivideSquare, iconBgColor: 'bg-slate-600',
    description: 'An arithmetic calculator with an editable expression and a separate result display.',
    projectType: 'Mobile Utility', technologies: ['Flutter', 'Dart', 'math_expressions'],
    overview: 'The keypad includes decimals, double-zero entry, backspace and all-clear. Expressions are evaluated locally, and the original input stays on screen so it can be edited for the next calculation.',
    images: [calculator], repoLink: 'https://github.com/mehrshadkhv/calculator_application',
  },
];

export const githubSideProjects: SideProject[] = [
  {
    id: 'side-drum-music', name: 'Drum Music', iconComponent: FiMusic, iconBgColor: 'bg-amber-700', tag: 'MUSIC APP',
    description: 'A six-pad drum kit that plays percussion samples when you tap the instruments.',
    overview: 'An illustrated drum kit covers six touch zones, each mapped to a different bundled WAV sample. Each tap has its own audio player so a cymbal can ring out over the next drum hit.',
    technologies: ['Flutter', 'Dart', 'audioplayers'], images: [drumMusic],
    link: 'https://github.com/mehrshadkhv/Drum_Music', linkText: 'View on GitHub',
  },
  {
    id: 'side-signal-vip', name: 'Signal VIP', iconComponent: FiBarChart2, iconBgColor: 'bg-teal-700', tag: 'UI PROTOTYPE',
    description: 'A Persian-language prototype of a cryptocurrency signal feed, built with sample data.',
    overview: 'Four example posts pair chart images with color-coded buy and sell prices. The welcome buttons lead directly to the feed: there is no account authentication or live signal service.',
    technologies: ['Flutter', 'Dart', 'Material Design'], images: [signalVip],
    link: 'https://github.com/mehrshadkhv/Signal-vip', linkText: 'View on GitHub',
  },
  {
    id: 'side-rock-paper-scissors', name: 'Rock Paper Scissors', iconComponent: FiScissors, iconBgColor: 'bg-orange-700', tag: 'MINI GAME',
    description: 'A one-button Persian-language app that draws two random rock, paper or scissors hands.',
    overview: 'Each press independently selects two hand images and shows them one above the other. Players can compare the pair themselves; the app does not declare a winner or keep score.',
    technologies: ['Flutter', 'Dart'], images: [rockPaperScissors],
    link: 'https://github.com/mehrshadkhv/rock_paper_scisser', linkText: 'View on GitHub',
  },
];
