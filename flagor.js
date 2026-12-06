const flagsQuestions = [
    //lättare frågor
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Sveriges flagga?",
        image: "https://flagcdn.com/w320/se.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Italiens flagga?",
        image: "https://flagcdn.com/w320/fr.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Rumäniens flagga?",
        image: "https://flagcdn.com/w320/ro.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Norges flagga?",
        image: "https://flagcdn.com/w320/dk.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Japans flagga?",
        image: "https://flagcdn.com/w320/jp.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Spaniens flagga?",
        image: "https://flagcdn.com/w320/pt.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Brasiliens flagga?",
        image: "https://flagcdn.com/w320/br.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Tysklands flagga?",
        image: "https://flagcdn.com/w320/be.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Kanadas flagga?",
        image: "https://flagcdn.com/w320/ca.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Finlands flagga?",
        image: "https://flagcdn.com/w320/is.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Greklands flagga?",
        image: "https://flagcdn.com/w320/gr.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Sant"]
    },
    {
        category: "flags",
        difficulty: "easy",
        type: "boolean",
        question: "Är detta Kinas flagga?",
        image: "https://flagcdn.com/w320/vn.png",
        options: ["Sant", "Falskt"],
        correctAnswers: ["Falskt"]
    },


    //medelsvåra frågor
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/ro.png",
        options: ["Belgien", "Rumänien", "Frankrike", "Italien"],
        correctAnswers: ["Rumänien"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/kr.png",
        options: ["Japan", "Kina", "Sydkorea", "Thailand"],
        correctAnswers: ["Sydkorea"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/ar.png",
        options: ["Argentina", "Brasilien", "Chile", "Mexiko"],
        correctAnswers: ["Argentina"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/ch.png",
        options: ["Danmark", "Österrike", "Polen", "Schweiz"],
        correctAnswers: ["Schweiz"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/pt.png",
        options: ["Spanien", "Portugal", "Italien", "Grekland"],
        correctAnswers: ["Portugal"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/tr.png",
        options: ["Tunisien", "Marocko", "Turkiet", "Egypten"],
        correctAnswers: ["Turkiet"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/au.png",
        options: ["Australien", "Nya Zeeland", "Storbritannien", "USA"],
        correctAnswers: ["Australien"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/ie.png",
        options: ["Italien", "Indien", "Mexiko", "Irland"],
        correctAnswers: ["Irland"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/ua.png",
        options: ["Sverige", "Ukraina", "Estland", "Finland"],
        correctAnswers: ["Ukraina"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/eg.png",
        options: ["Irak", "Marocko", "Egypten", "Jordanien"],
        correctAnswers: ["Egypten"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/nl.png",
        options: ["Nederländerna", "Frankrike", "Ryssland", "Luxemburg"],
        correctAnswers: ["Nederländerna"]
    },
    {
        category: "flags",
        difficulty: "medium",
        type: "single",
        question: "Vilket land tillhör flaggan?",
        image: "https://flagcdn.com/w320/za.png",
        options: ["Kenya", "Nigeria", "Ghana", "Sydafrika"],
        correctAnswers: ["Sydafrika"]
    },

    
    //svåra frågor
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har ett nordiskt kors på sin flagga?",
        options: ["Sverige", "Finland", "Tyskland", "Danmark"],
        correctAnswers: ["Sverige", "Finland", "Danmark"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har en halvmåne på sin flagga?",
        options: ["Turkiet", "Pakistan", "Japan", "Tunisien"],
        correctAnswers: ["Turkiet", "Pakistan", "Tunisien"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har exakt tre vertikala färgfält på sin flagga?",
        options: ["Frankrike", "Tyskland", "Italien", "Rumänien"],
        correctAnswers: ["Frankrike", "Italien", "Rumänien"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har grönt på sin flagga?",
        options: ["Brasilien", "Portugal", "Japan", "Nigeria"],
        correctAnswers: ["Brasilien", "Portugal", "Nigeria"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har stjärnor på sin flagga?",
        options: ["USA", "Kina", "Kanada", "Vietnam"],
        correctAnswers: ["USA", "Kina", "Vietnam"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har endast rött och vitt på sin flagga?",
        options: ["Japan", "Polen", "Sverige", "Kanada"],
        correctAnswers: ["Japan", "Polen", "Kanada"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har svart på sin flagga?",
        options: ["Tyskland", "Belgien", "Frankrike", "Estland"],
        correctAnswers: ["Tyskland", "Belgien", "Estland"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har en sol på sin flagga?",
        options: ["Argentina", "Uruguay", "Kanada", "Kazakstan"],
        correctAnswers: ["Argentina", "Uruguay", "Kazakstan"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har endast blått och gult på sin flagga?",
        options: ["Sverige", "Ukraina", "Norge", "Rumänien"],
        correctAnswers: ["Sverige", "Ukraina"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har en kvadratisk nationalflagga?",
        options: ["Schweiz", "Vatikanstaten", "Frankrike", "Belgien"],
        correctAnswers: ["Schweiz", "Vatikanstaten"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har en örn på sin nationalflagga?",
        options: ["Albanien", "Mexiko", "Egypten", "Spanien"],
        correctAnswers: ["Albanien", "Mexiko", "Egypten"]
    },
    {
        category: "flags",
        difficulty: "hard",
        type: "multiple",
        question: "Vilka länder har Storbritanniens flagga i sin egen flagga?",
        options: ["Australien", "Nya Zeeland", "Kanada", "Fiji"],
        correctAnswers: ["Australien", "Nya Zeeland", "Fiji"]
    }
];