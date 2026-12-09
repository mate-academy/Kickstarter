'use strict';

const media = document.querySelector('.presentation__media');
const playButton = document.querySelector('.presentation__play');

playButton.addEventListener('click', () => {
  const videoId = playButton.dataset.video;
  const video = document.createElement('iframe');

  video.className = 'presentation__video';
  video.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  video.title = 'Luna by crazybaby';
  video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  video.allowFullscreen = true;

  media.replaceChildren(video);
});
