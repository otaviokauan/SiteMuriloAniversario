// Audio control
const audio = document.getElementById("backgroundMusic")
const playButton = document.getElementById("playButton")
let isPlaying = false

playButton.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause()
    playButton.innerHTML =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>'
    playButton.classList.remove("playing")
  } else {
    audio.play()
    playButton.innerHTML =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
    playButton.classList.add("playing")
  }
  isPlaying = !isPlaying
})

function createHeart() {
  const heart = document.createElement("div")
  heart.classList.add("heart")

  const sizes = ["small", "", "large"]
  const randomSize = sizes[Math.floor(Math.random() * sizes.length)]
  if (randomSize) heart.classList.add(randomSize)

  const colors = ["pink", "red", "light", "gold"]
  const randomColor = colors[Math.floor(Math.random() * colors.length)]
  heart.classList.add(randomColor)

  const heartEmojis = ["❤️", "💕", "💖", "💗"]
  heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]

  heart.style.left = Math.random() * 100 + "vw"
  heart.style.animationDelay = Math.random() * 5 + "s"

  const duration =
    randomSize === "small"
      ? Math.random() * 3 + 12
      : randomSize === "large"
        ? Math.random() * 2 + 9
        : Math.random() * 3 + 11
  heart.style.animationDuration = duration + "s"

  document.body.appendChild(heart)

  setTimeout(() => {
    heart.remove()
  }, duration * 1000)
}

function startHeartAnimation() {
  setInterval(() => {
    createHeart()
    if (Math.random() > 0.5) {
      setTimeout(createHeart, 150)
    }
    if (Math.random() > 0.7) {
      setTimeout(createHeart, 300)
    }
  }, 350)
}

for (let i = 0; i < 25; i++) {
  setTimeout(createHeart, i * 150)
}

startHeartAnimation()

window.addEventListener("load", () => {
  // Tentar reproduzir imediatamente
  const playPromise = audio.play()

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isPlaying = true
        playButton.innerHTML =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
        playButton.classList.add("playing")
      })
      .catch(() => {
        // Se bloqueado, tentar após primeira interação do usuário
        document.body.addEventListener(
          "click",
          () => {
            if (!isPlaying) {
              audio.play()
              isPlaying = true
              playButton.innerHTML =
                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
              playButton.classList.add("playing")
            }
          },
          { once: true },
        )
      })
  }
})
