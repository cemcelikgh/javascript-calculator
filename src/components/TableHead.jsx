function TableHead({ processDisplay, inputDisplay }) {

  return <>
    <thead>
      <tr>
        <td id='process-display' colSpan={4}>
          {processDisplay}
        </td>
      </tr>
      <tr>
        <td id='input-display' colSpan={4}>
          {inputDisplay}
        </td>
      </tr>
    </thead>
  </>

};

export default TableHead;
