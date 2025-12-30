import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as actionCreators from './State/action_creators';





const Shop = () => {
    const dispatch = useDispatch();

    const balance = useSelector(state => state.amount)

   const {depositMoney ,withdrawMoney} = bindActionCreators(actionCreators, dispatch);

  return (
    <div>
        <h4> Deposit/Withdraw Money </h4>
      {/* <button className= "btn btn-primary mx-2" onClick={(amount) => { dispatch(actionCreators.withdrawMoney(100))}}> - </button>
       Update Balance
      <button className= "btn btn-danger mx-2" onClick={(amount) => { dispatch(actionCreators.depositMoney(100))}}> + </button> */}
       <button className= "btn btn-primary mx-2" onClick={() => {withdrawMoney(100)}}> - </button>
       Update Balance ({balance})
      <button className= "btn btn-danger mx-2" onClick={() => {depositMoney(100)}}> + </button>
    </div>
  )
}

export default Shop
