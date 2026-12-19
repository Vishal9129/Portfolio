import {existsSync} from "node:fs"
import {person} from "../data/portfolio"

export function hasResume(){
 return Boolean(person.resume && existsSync("public"+person.resume))
}
