
export default function Main() {
  const handleLogout = () =>{
    localStorage.removeItem('token');
      window.location.href = '/login';
      
    
  }


  return (
    <div className='container py-5'>
        <nav className='d-flex justify-content-between align-items-center mb-4'>
            <h3 className='m-0 '>FakeBook</h3>
            <button className='btn btn-outline-danger' onClick={handleLogout}>Logout</button>

        </nav>
        <div className='text-center'>
            <h4>Welcome User</h4>
            <p className='text-muted'>You're are Logged in . This page is protecteed by your JWT</p>
        </div>
      
    </div>
  )
}
