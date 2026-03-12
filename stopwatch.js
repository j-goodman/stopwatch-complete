const timeDisplay = document.getElementById('time')
const startButton = document.getElementById('start-btn')
const stopButton = document.getElementById('stop-btn')

let startTime = Date.now()
let elapsedTime = 0
let timerIsRunning = false

const updateDisplay = () => {
	if (timerIsRunning) {
		elapsedTime = Date.now() - startTime
	}
	timeDisplay.innerText = elapsedTime
}

setInterval(updateDisplay, 49)

const startStopwatch = () => {
	timerIsRunning = true
	startTime = Date.now()
	startButton.disabled = true
	stopButton.disabled = false
}

startButton.addEventListener('click', startStopwatch)

const stopStopwatch = () => {
	timerIsRunning = false
	startButton.disabled = false
	stopButton.disabled = true
}

stopButton.addEventListener('click', stopStopwatch)