
const textarea = document.getElementById('textInput')
const usedSpan = document.getElementById('usedCount')
const remainingSpan = document.getElementById('remainingCount')


const MAX = 50


function updateCounters() {
    
    let used = textarea.value.length
    
    
    let remaining = MAX - used
    
    
    usedSpan.textContent = used
    remainingSpan.textContent = remaining
}


textarea.addEventListener('input', updateCounters)

updateCounters()