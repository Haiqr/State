import { Game } from "./game.js";
import { gameOver } from "./gameOver.js";
import { title } from "./title.js";
import { toolbox } from "./toolbox.js";

let canvas = document.getElementById("canvas");
let pnecil = canvas.getContext("2d");
let toolbox = new ToolBox();

let game = new Game();
let gameOver = new GameOver();
let title = new Title();

let state = titlel

function gameLoop() {
    state.update();
}


setInterval(gameLoop, 1000 / 60);