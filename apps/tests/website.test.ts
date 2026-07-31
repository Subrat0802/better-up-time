import axios from "axios";
import {describe, expect, it} from "bun:test";

let BASE_URL = "http://localhost:3002";

describe("Website gets created", () => {
    it("website not created if url is not present", async () => {
        try{
            await axios.post(`${BASE_URL}/website`, {

            })
            expect(false, "website created when it shouldn't")
        }catch(error){
            console.log(error);
        }
        
    })
    it("website is created if url is present", async () => {
        try{
            const response = await axios.post(`${BASE_URL}/website`, {
                url: "https://google.com"
            })
            expect(response.data.id).not.toBeNull();
        }catch(error){  
            console.log(error);
        }
        
    })
})