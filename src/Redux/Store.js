import { configureStore } from "@reduxjs/toolkit";
import {King} from "./Slice";


export const store = configureStore(
    {
        reducer:{
            counter:King,
    }
}
);