db.socios.find({
    nome_socio: {
        $regex: "Lucas",
        $options: "i"
    }
})




db.socios.createIndex({
    nome_socio: "text"
})

db.socios.getIndexes()

db.socios.find({
    $text: {
        $search: "Lucas"
    }
}).explain("executionStats")



// PESQUISA SEM INDICE
executionTimeMillis: 20573;
totalKeysExamined: 0;
totalDocsExamined: 25772260;


// PESQUISA COM INDICE
executionTimeMillis: 5649,
totalKeysExamined: 167904;
totalDocsExamined: 167904;