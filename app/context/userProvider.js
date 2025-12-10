// 'use client'
// import React from 'react'
// import AuthContext from './useContext'
// import { useState, useEffect } from 'react'

// const userProvider = ({ children }) => {
//     const [user, setuser] = useState({})

    
//     async function getuser() {
//         let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/me`)
//         let res = await r.json()
//         console.log(res)
//         setuser(res)
//     }

//     useEffect(() => {
//         getuser()
//     }, [])


//     return (
//         <AuthContext.Provider value={{user, setuser}}>
//             {children}
//         </AuthContext.Provider>
//     )
// }

// export default userProvider



'use client'
import React, { useState, useEffect } from 'react'
import AuthContext from './useContext'

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  async function getUser() {
    try {
      let r = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/auth/me`, {
        credentials: "include" // ✅ important for cookies
      })
      let res = await r.json()
      setUser(res)
    } catch (err) {
      console.error("Error fetching user:", err)
      (null)
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export default UserProvider
