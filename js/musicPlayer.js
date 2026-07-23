// scripts.js  
  
document.addEventListener("DOMContentLoaded", function() {  
    // 音乐列表  
    const musicList = [    
        'audio/haveyouseentheshadow.mp3',  
        'audio/collectdream.mp3', 
        'audio/argumentandrefutation.mp3',
        'audio/crackthemoon.mp3', 
        'audio/longstandingsteamengine.mp3' // 添加更多BGM文件路径  
   ];  
  
    let currentIndex = 0; // 当前播放的音乐索引  
    let audioElement = null; // <audio>元素  
    let isPlaying = false; // 播放状态  
    const controlButton = document.getElementById('controlButton');  
    const statusDiv = document.getElementById('status');  
  
    function playMusic(index) {  
        if (audioElement) {  
            // 移除旧的<audio>元素（避免内存泄漏）  
            document.body.removeChild(audioElement);  
        }  
  
        audioElement = document.createElement('audio');  
        audioElement.src = musicList[index];  
        audioElement.autoplay = false; // 不自动播放，因为我们通过按钮控制  
        audioElement.loop = false;  
  
        // 更新播放状态  
        isPlaying = true;  
        controlButton.textContent = '暂停';  
  
        // 当音乐播放完毕时，播放下一首  
        audioElement.addEventListener('ended', function() {  
            currentIndex = (currentIndex + 1) % musicList.length;  
            playMusic(currentIndex);  
        });  
  
        // 播放音乐  
        audioElement.play();  
  
        // 将<audio>元素添加到文档中  
        document.body.appendChild(audioElement);  
    }  
  
    function pauseMusic() {  
        if (audioElement) {  
            audioElement.pause();  
            isPlaying = false;  
            controlButton.textContent = '播放';  
        }  
    }  
  
    // 控制按钮点击事件  
    controlButton.addEventListener('click', function() {  
        if (isPlaying) {  
            pauseMusic();  
        } else {  
            playMusic(currentIndex);  
        }  
    });  
  
    // 初始化状态（可选，因为页面加载时不会立即播放）  
    controlButton.textContent = '播放';  
    statusDiv.textContent = '';  
  
    // 注意：这里没有立即调用playMusic，因为我们想要通过按钮来控制播放  
});