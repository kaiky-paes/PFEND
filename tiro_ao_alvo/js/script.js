function startGame() {
	var level = document.getElementById('level').value

	if (level === '') {
		alert('Selecione uma dificuldade para iniciar o jogo')
		return false
	}

	window.location.href = "html/app.html?" + level

}

var height = 0
var width = 0
var healthpoints = 1
var time = 15

var createTargetTime = 1500

var level = window.location.search
level = level.replace('?', '')

if (level === 'easy') {

	createTargetTime = 1750
} else if (level === 'normal') {

	createTargetTime = 1250
} else if (level === 'hard') {

	createTargetTime = 800
}

function resizeGameStage() {
	height = window.innerHeight
	width = window.innerWidth

	console.log(width, height)
}

resizeGameStage()

var stopwatch = setInterval(function () {

	time -= 1

	if (time < 0) {
		clearInterval(stopwatch)
		clearInterval(createTarget)
		window.location.href = '../html/end.html?victory'
	} else {
		document.getElementById('stopwatch').innerHTML = time
	}

}, 1000)


function randomPosition() {

	if (document.getElementById('target')) {
		document.getElementById('target').remove()

		if (healthpoints > 3) {
			window.location.href = '../html/end.html?defeat'
		} else {
			document.getElementById('hp' + healthpoints).src = "../img/empty_heart.png"

			healthpoints++
		}
	}

	var positionX = Math.floor(Math.random() * width) - 90
	var positionY = Math.floor(Math.random() * height) - 90

	positionX = positionX < 0 ? 0 : positionX
	positionY = positionY < 0 ? 0 : positionY

	var target = document.createElement('img')
	target.src = '../img/target.png'

	var size = randomSize()
	target.style.height = size + 'px'
	target.style.width = size + 'px'

	target.className = randomSide()
	target.style.left = positionX + 'px'
	target.style.top = positionY + 'px'
	target.style.position = 'absolute'
	target.id = 'target'
	target.onclick = function () {
		this.remove()
	}

	document.body.appendChild(target)
}

function randomSize() {
	var min = 50
	var max = 90

	return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomSide() {
	var classe = Math.floor(Math.random() * 2)

	switch (classe) {
		case 0:
			return 'sideA'

		case 1:
			return 'sideB'

	}
}