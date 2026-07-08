import { useState} from "react"
import { FormWrapper,Button, Input,Field } from "../Styles/input"
type anaParams = {
    loginId:string|"",
    loginPw:string|"",
    adminUserId:string|"",
    userId:string|"",
    passwd:string|"",
    companyManagementCd1:string|"",
    companyManagementCd2:string|"",
    companyManagementCd3:string|"",
    companyManagementCd4:string|"",
    dateFlight1:string|"",
    dateFlight2:string|"",
    sendDataFlg:string|"",
    sendDataUrl:string|"",
    sendDataType:string|"",
}
export default function Ana(){
    const [anaParams,setAnaParams] = useState<anaParams>({
        loginId:"FCL17669",
        loginPw:"kumamotoken*2022",
        adminUserId:"center2023",
        userId:"",
        passwd:"",
        companyManagementCd1:"SCL45110",
        companyManagementCd2:"",
        companyManagementCd3:"",
        companyManagementCd4:"SCL45110",
        dateFlight1:"",
        dateFlight2:"",
        sendDataFlg:"",
        sendDataUrl:"",
        sendDataType:"",
    })
    async function login() {
        const res = await fetch("http://localhost:5000/api/ana/seamlessLogin",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(anaParams),
        })
        const data = await res.json()
        console.log("ANA login Result:",data)
            if (data.cookies) {
                data.cookies.forEach((c:any) => {
                document.cookie = c; // そのままセット
                });
            }

        // ANA Biz に遷移
        window.location.href ="https://aswbe.ana.co.jp/webapps/reservation/anabiz-seamless-login";
    };

    
    const updateParam = (key:keyof anaParams,value:any) =>{
        setAnaParams(prev =>({...prev,[key]:value}))
    }
    return(
        <>
            <FormWrapper>
                <Field>
                    <Input type="text" name="" id=""
                        placeholder="loginId:企業・組織ID"
                        value={anaParams.loginId}
                        onChange={(e)=>updateParam("loginId",e.target.value)}
                    />
                </Field>
                <Field>
                    <Input type="text" name="" id=""
                        placeholder="loginPw:企業・組織パスワード"
                        value={anaParams.loginPw}
                        onChange={(e)=>updateParam("loginPw",e.target.value)}
                    />
                </Field>
                    <Input type="text" name="" id="" 
                        placeholder="adminUserId:管理者ID"
                        value={anaParams.adminUserId}
                        onChange={(e)=>updateParam("adminUserId",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="userId:AMC会員番号"
                        value={anaParams.userId}
                        onChange={(e)=>updateParam("userId",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="password:AMCパスワード"
                        value={anaParams.passwd}
                        onChange={(e)=>updateParam("passwd",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="companyManagementCd1:企業用管理コード1"
                        value={anaParams.companyManagementCd1}
                        onChange={(e)=>updateParam("companyManagementCd1",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="companyManagementCd2"
                        value={anaParams.companyManagementCd2}
                        onChange={(e)=>updateParam("companyManagementCd2",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="companyManagementCd3"
                        value={anaParams.companyManagementCd3}
                        onChange={(e)=>updateParam("companyManagementCd3",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="companyManagementCd4"
                        value={anaParams.companyManagementCd4}
                        onChange={(e)=>updateParam("companyManagementCd4",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="dateFlight1"
                        value={anaParams.dateFlight1}
                        onChange={(e)=>updateParam("dateFlight1",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="dateFlight2"
                        value={anaParams.dateFlight2}
                        onChange={(e)=>updateParam("dateFlight2",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="sendDataFlg"
                        value={anaParams.sendDataFlg}
                        onChange={(e)=>updateParam("sendDataFlg",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="sendDataUrl"
                        value={anaParams.sendDataUrl}
                        onChange={(e)=>updateParam("sendDataUrl",e.target.value)}
                    />
                    <Input type="text" name="" id="" 
                        placeholder="sendDataType"
                        value={anaParams.sendDataType}
                        onChange={(e)=>updateParam("sendDataType",e.target.value)}
                    />
                    <Button onClick={login}>ANAにLogin</Button>       
            </FormWrapper>
            
        </>
    )
}
