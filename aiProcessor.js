function analyzeEmail(message){

    let intent = "general"
    let score = 5

    if(message.toLowerCase().includes("pricing") || message.toLowerCase().includes("price")){
        intent = "sales"
        score = 8
    }

    if(message.toLowerCase().includes("help") || message.toLowerCase().includes("support")){
        intent = "support"
        score = 6
    }

    const reply = "Thank you for contacting us. Our team will get back to you shortly."

    return {
        intent: intent,
        lead_score: score,
        reply: reply
    }

}

module.exports = analyzeEmail