import { useEffect, useState, useRef } from 'react'
import './Styles.css'
import Trash from '../../assets/Trash.svg'

import api from '../../services/api'

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers() {
    const usersFromApi = await api.get('/usuarios')
    setUsers(usersFromApi.data)
  }

  async function CreateUsers() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })

    getUsers() // Chama o GET de novo para atualizar a lista na tela na hora!
  }

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)
    getUsers()
  }

  useEffect(() => {
    
  }, [])

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de usuários</h1>
        <input name='nome' type='text' placeholder="Nome" ref={inputName} />
        <input name='idade' type='number' placeholder="Idade" ref={inputAge} />
        <input name='email' type='email' placeholder="E-mail" ref={inputEmail} />
        <button type='button' onClick={CreateUsers}>Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className="user-card">
          <div>
            <p><b>Nome:</b> {user.name}</p>
            <p><b>Idade:</b> {user.age}</p>
            <p><b>Email:</b> {user.email}</p>
          </div>
          <button className="trash-button" onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="Lixeira" width="20px" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Home