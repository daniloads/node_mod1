const express = require('express');
console.log(express)
const server = express();
server.use(express.json());


const cursos = ['NodeJS', 'JavaScript', 'ReactNative', 'AngularJS'];

//Query params = ?nome=NodeJs
//Rout Params = /curso/2
//Request Body = {nome, "nodejs"}

//localhost:3000/curso/2

//CRUD CREATE, READ, UPDATE, DELETE

//MIDDLEAWARE GLOBAL
server.use((req,res,next)=>{
  console.log(`URL CHAMADA:${req.url}`);
  return next();
});

function checkCurso(req,res,next){
  if(!req.body.name){
    return res.status(400).json({error: "Nome do curso é obrigatorio"});
  }

  return next();
}

function checkIndexCurso(req,res,next){
   const curso = cursos[req.params.index];
  if(!curso){
    return res.status(400).json({error: "Usuario nao existe"});
  }
  req.curso = curso;
  return next();
}

server.get('/cursos',(req, res)=>{
  return res.json(cursos);
});

server.get('/cursos/:index', checkIndexCurso, (req,res)=>{
  return res.json(req.curso);
});

server.post('/cursos',checkCurso, (req, res)=>{
  const {name} = req.body;
  cursos.push(name);
  return res.json(cursos);
});


server.put('/cursos/:index', checkIndexCurso, checkCurso, (req,res)=> {
  const {index} = req.params;
  const {name} = req.body;
  cursos[index] = name;
  return res.json(cursos);
});

server.delete('/cursos/:index', checkIndexCurso, (req,res)=>{
  const {index} = req.params;
  cursos.splice(index,1);
  return res.json(cursos);
});

server.listen(3000);