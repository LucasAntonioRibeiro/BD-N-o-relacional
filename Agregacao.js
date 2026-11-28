// Coleção cidades
db.tmp_Pessoas.aggregate([
    {
        $group: {
            _id: {
                nome: "$cidade",
                estado: "$estado"
            }
        }
    },
    {
        $project: {
            _id: 0,
            nome: "$_id.nome",  
            estado: "$_id.estado"
        }
    },
    {
        $out: "cidades"
    }
])

// coleção enderecos
db.tmp_Pessoas.aggregate([
    {
        $lookup: {
            from: "cidades",
            localField: "cidade",
            foreignField: "nome",
            as: "cidade_info"
        }
    },
    {
        $unwind: "$cidade_info"
    },
    {
        $project: {
            id_cidade: "$cidade_info._id",
            logradouro: "$endereco",
            numero: 1,
            cep: 1
        }
    },
    {
        $out: "enderecos"
    }
])

// coleção clientes

db.tmp_Pessoas.aggregate([
    {
        $lookup: {
            from: "enderecos",
            localField: "cep",
            foreignField: "cep",
            as: "endereco_info"
        }
    },
    {
        $unwind: "$endereco_info"
    },
    {
        $project: {
            _id: "$id_cliente",
            id_endereco: "$endereco_info._id",
            nome: 1,
            data_nascimento: "$data_nasc",
            sexo: 1
        }
    },
    {
        $out: "clientes"
    }
])

//coleção produtos


db.tmp_compras.aggregate([
    {
        $unwind: "$itens"
    },
    {
        $group: {
            _id: "$itens.id_produto",
            nome: { $first: "$itens.nome" },
            valor_unitario: { $first: "$itens.valor_unitario" }
        }
    },
    {
        $project: {
            _id: 1,
            nome: 1,
            valor_unitario: 1
        }
    },
    {
        $out: "produtos"
    }
])

//coleção pedidos

db.tmp_compras.aggregate([
    {
        $project: {
            _id: 0,
            id_cliente: 1,
            data_pedido: 1,
            itens: 1
        }
    },
    {
        $out: "pedidos"
    }
])
