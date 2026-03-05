import React, { useState } from 'react';

function HeaderSite() {
    const [reger , setReger] = useState(false)


  return (
    <React.Fragment>
      <div className='header'>
        <header className='header-list'>
          <span>
            logo
          </span>
            <a href="">Контакты</a>
            <a href="">О нас</a>
          <div className='reg'>
            <button onClick={()=> {
                setReger(true)
            }} className='btn-reg'>
                Войти
            </button>
          </div>
        </header>

        {reger &&(
            <div className='reg-form'>
                <div onClick={()=>{
                    setReger(false)
                }} className='form-overlay'></div>
                <div className='form-content'>
                    <h3>Регирстрация</h3>
                    <form onSubmit={(e)=>{
                        e.preventDefault()
                    }}>
                        <input type="text" placeholder='Имя' required/>
                        <input type="email" placeholder='Почта' required/>
                        <input type="password" placeholder='Пароль' required />
                        <button type='submit'>Зарегистроваться</button>
                    </form>
                    <button onClick={() =>setReger(false)} >Закрыть</button>
                </div>
            </div>
        )}

      </div>
    </React.Fragment>
  );
}

export default HeaderSite;
