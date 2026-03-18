import React from 'react';
import './divider.css';

export default function Divider(){
  return (
    <div dangerouslySetInnerHTML={{__html: `<div class="divider"><div class="divider-diamond"></div></div>`}} />
  );
}
