_declareType_6(
  "ByteArray",
  true,
  "ByteArray",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  [],
  null,
);
_declareMethodList_3(["ByteArray"], "ByteArray", [[
  ["String", "utf8String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKCd1dGYtOCcpLmRlY29kZShfc2VsZikubm9ybWFsaXplKCdORkMnKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("utf-8").decode(_self).normalize("NFC");
  }, ["self"]),
], [
  ["asciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKCdhc2NpaScpLmRlY29kZShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("ascii").decode(_self);
  }, ["self"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KF9zZWxmLCBfaW5kZXgpOwoJCWlmKHplcm9JbmRleCAhPSAtMS4wKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGZbemVyb0luZGV4XQoJCQkpOwoJCX0KCQk+CgkJaWZBYnNlbnQoKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1.0) {
      return sl.integer(
        _self[zeroIndex],
      );
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["base16Encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hcCA9ICcwMTIzNDU2Nzg5QUJDREVGJy5hc2NpaUJ5dGVBcnJheTsKCQlsZXQgYXJyYXkgPSBCeXRlQXJyYXkoc2VsZi5zaXplICogMkwsIDBMKTsKCQlsZXQgaW5kZXggPSAxTDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhcnJheVtpbmRleF0gOj0gbWFwW2VhY2guYml0U2hpZnRSaWdodCg0TCkgKyAxTF07CgkJCWFycmF5W2luZGV4ICsgMUxdIDo9IG1hcFtlYWNoLmJpdEFuZCgxNUwpICsgMUxdOwoJCQlpbmRleCA6PSBpbmRleCArIDJMCgkJfTsKCQlhcnJheS5hc2NpaVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _map = _asciiByteArray_1("0123456789ABCDEF");
    let _array = _ByteArray_2(_asterisk_2(_size_1(_self), 2n), 0n);
    let _index = 1n;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _putInPlace_3(
          _array,
          _index,
          _at_2(_map, _plusSign_2(_bitShiftRight_2(_each, 4n), 1n)),
        );
        _putInPlace_3(
          _array,
          _plusSign_2(_index, 1n),
          _at_2(_map, _plusSign_2(_bitAnd_2(_each, 15n), 1n)),
        );
        return _index = _plusSign_2(_index, 2n);
      }, ["each"]),
    );
    return _asciiString_1(_array);
  }, ["self"]),
], [
  ["base64Encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudG9CYXNlNjQoCgkJCXsKCQkJCWFscGhhYmV0OiAiYmFzZTY0IiwKCQkJCW9taXRQYWRkaW5nOiBmYWxzZQoJCQl9CgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.toBase64(
      {
        alphabet: "base64",
        omitPadding: false,
      },
    );
  }, ["self"]),
], [
  ["bitCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyBlYWNoLmJpdENvdW50CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _plusSign_2(_answer, _bitCount_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJaWYoX2FGdW5jdGlvbl8xIGluc3RhbmNlb2YgRnVuY3Rpb24pIHsKCQkJcmV0dXJuIF9zZWxmLm1hcCgKCQkJCWZ1bmN0aW9uKGVsZW1lbnQsIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSB7CgkJCQkJcmV0dXJuIE51bWJlcigKCQkJCQkJX2FGdW5jdGlvbl8xKAoJCQkJCQkJc2wuaW50ZWdlcihlbGVtZW50KQoJCQkJCQkpCgkJCQkJKTsKCQkJCX0KCQkJKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ2NvbGxlY3Q6IG5vdCBhIGZ1bmN0aW9uJykKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    if (_aFunction_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return Number(
            _aFunction_1(
              sl.integer(element),
            ),
          );
        },
      );
    }
    /* Statements */
    return _error_2(_self, "collect: not a function");
  }, ["self", "aFunction/1"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGludGVnZXJTdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _integerString_1);
  }, ["self"]),
], [
  ["crc16"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhYmxlID0gWwoJCQkxNmIwMDAwIDE2YkMwQzEgMTZiQzE4MSAxNmIwMTQwIDE2YkMzMDEgMTZiMDNDMCAxNmIwMjgwIDE2YkMyNDEKCQkJMTZiQzYwMSAxNmIwNkMwIDE2YjA3ODAgMTZiQzc0MSAxNmIwNTAwIDE2YkM1QzEgMTZiQzQ4MSAxNmIwNDQwCgkJCTE2YkNDMDEgMTZiMENDMCAxNmIwRDgwIDE2YkNENDEgMTZiMEYwMCAxNmJDRkMxIDE2YkNFODEgMTZiMEU0MAoJCQkxNmIwQTAwIDE2YkNBQzEgMTZiQ0I4MSAxNmIwQjQwIDE2YkM5MDEgMTZiMDlDMCAxNmIwODgwIDE2YkM4NDEKCQkJMTZiRDgwMSAxNmIxOEMwIDE2YjE5ODAgMTZiRDk0MSAxNmIxQjAwIDE2YkRCQzEgMTZiREE4MSAxNmIxQTQwCgkJCTE2YjFFMDAgMTZiREVDMSAxNmJERjgxIDE2YjFGNDAgMTZiREQwMSAxNmIxREMwIDE2YjFDODAgMTZiREM0MQoJCQkxNmIxNDAwIDE2YkQ0QzEgMTZiRDU4MSAxNmIxNTQwIDE2YkQ3MDEgMTZiMTdDMCAxNmIxNjgwIDE2YkQ2NDEKCQkJMTZiRDIwMSAxNmIxMkMwIDE2YjEzODAgMTZiRDM0MSAxNmIxMTAwIDE2YkQxQzEgMTZiRDA4MSAxNmIxMDQwCgkJCTE2YkYwMDEgMTZiMzBDMCAxNmIzMTgwIDE2YkYxNDEgMTZiMzMwMCAxNmJGM0MxIDE2YkYyODEgMTZiMzI0MAoJCQkxNmIzNjAwIDE2YkY2QzEgMTZiRjc4MSAxNmIzNzQwIDE2YkY1MDEgMTZiMzVDMCAxNmIzNDgwIDE2YkY0NDEKCQkJMTZiM0MwMCAxNmJGQ0MxIDE2YkZEODEgMTZiM0Q0MCAxNmJGRjAxIDE2YjNGQzAgMTZiM0U4MCAxNmJGRTQxCgkJCTE2YkZBMDEgMTZiM0FDMCAxNmIzQjgwIDE2YkZCNDEgMTZiMzkwMCAxNmJGOUMxIDE2YkY4ODEgMTZiMzg0MAoJCQkxNmIyODAwIDE2YkU4QzEgMTZiRTk4MSAxNmIyOTQwIDE2YkVCMDEgMTZiMkJDMCAxNmIyQTgwIDE2YkVBNDEKCQkJMTZiRUUwMSAxNmIyRUMwIDE2YjJGODAgMTZiRUY0MSAxNmIyRDAwIDE2YkVEQzEgMTZiRUM4MSAxNmIyQzQwCgkJCTE2YkU0MDEgMTZiMjRDMCAxNmIyNTgwIDE2YkU1NDEgMTZiMjcwMCAxNmJFN0MxIDE2YkU2ODEgMTZiMjY0MAoJCQkxNmIyMjAwIDE2YkUyQzEgMTZiRTM4MSAxNmIyMzQwIDE2YkUxMDEgMTZiMjFDMCAxNmIyMDgwIDE2YkUwNDEKCQkJMTZiQTAwMSAxNmI2MEMwIDE2YjYxODAgMTZiQTE0MSAxNmI2MzAwIDE2YkEzQzEgMTZiQTI4MSAxNmI2MjQwCgkJCTE2YjY2MDAgMTZiQTZDMSAxNmJBNzgxIDE2YjY3NDAgMTZiQTUwMSAxNmI2NUMwIDE2YjY0ODAgMTZiQTQ0MQoJCQkxNmI2QzAwIDE2YkFDQzEgMTZiQUQ4MSAxNmI2RDQwIDE2YkFGMDEgMTZiNkZDMCAxNmI2RTgwIDE2YkFFNDEKCQkJMTZiQUEwMSAxNmI2QUMwIDE2YjZCODAgMTZiQUI0MSAxNmI2OTAwIDE2YkE5QzEgMTZiQTg4MSAxNmI2ODQwCgkJCTE2Yjc4MDAgMTZiQjhDMSAxNmJCOTgxIDE2Yjc5NDAgMTZiQkIwMSAxNmI3QkMwIDE2YjdBODAgMTZiQkE0MQoJCQkxNmJCRTAxIDE2YjdFQzAgMTZiN0Y4MCAxNmJCRjQxIDE2YjdEMDAgMTZiQkRDMSAxNmJCQzgxIDE2YjdDNDAKCQkJMTZiQjQwMSAxNmI3NEMwIDE2Yjc1ODAgMTZiQjU0MSAxNmI3NzAwIDE2YkI3QzEgMTZiQjY4MSAxNmI3NjQwCgkJCTE2YjcyMDAgMTZiQjJDMSAxNmJCMzgxIDE2YjczNDAgMTZiQjEwMSAxNmI3MUMwIDE2YjcwODAgMTZiQjA0MQoJCQkxNmI1MDAwIDE2YjkwQzEgMTZiOTE4MSAxNmI1MTQwIDE2YjkzMDEgMTZiNTNDMCAxNmI1MjgwIDE2YjkyNDEKCQkJMTZiOTYwMSAxNmI1NkMwIDE2YjU3ODAgMTZiOTc0MSAxNmI1NTAwIDE2Yjk1QzEgMTZiOTQ4MSAxNmI1NDQwCgkJCTE2YjlDMDEgMTZiNUNDMCAxNmI1RDgwIDE2YjlENDEgMTZiNUYwMCAxNmI5RkMxIDE2YjlFODEgMTZiNUU0MAoJCQkxNmI1QTAwIDE2YjlBQzEgMTZiOUI4MSAxNmI1QjQwIDE2Yjk5MDEgMTZiNTlDMCAxNmI1ODgwIDE2Yjk4NDEKCQkJMTZiODgwMSAxNmI0OEMwIDE2YjQ5ODAgMTZiODk0MSAxNmI0QjAwIDE2YjhCQzEgMTZiOEE4MSAxNmI0QTQwCgkJCTE2YjRFMDAgMTZiOEVDMSAxNmI4RjgxIDE2YjRGNDAgMTZiOEQwMSAxNmI0REMwIDE2YjRDODAgMTZiOEM0MQoJCQkxNmI0NDAwIDE2Yjg0QzEgMTZiODU4MSAxNmI0NTQwIDE2Yjg3MDEgMTZiNDdDMCAxNmI0NjgwIDE2Yjg2NDEKCQkJMTZiODIwMSAxNmI0MkMwIDE2YjQzODAgMTZiODM0MSAxNmI0MTAwIDE2YjgxQzEgMTZiODA4MSAxNmI0MDQwCgkJXTsKCQlsZXQgY3JjID0gMEw7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlsZXQgb2N0ZXQgPSBzZWxmW2luZGV4XTsKCQkJbGV0IHRhYmxlSW5kZXggPSBjcmMuYml0WG9yKG9jdGV0KS5iaXRBbmQoMTZiRkYpICsgMUw7CgkJCWNyYyA6PSBjcmMuYml0U2hpZnRSaWdodCg4TCkuYml0WG9yKHRhYmxlW3RhYmxlSW5kZXhdKQoJCX07CgkJY3JjCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _table = [
      0n,
      49345n,
      49537n,
      320n,
      49921n,
      960n,
      640n,
      49729n,
      50689n,
      1728n,
      1920n,
      51009n,
      1280n,
      50625n,
      50305n,
      1088n,
      52225n,
      3264n,
      3456n,
      52545n,
      3840n,
      53185n,
      52865n,
      3648n,
      2560n,
      51905n,
      52097n,
      2880n,
      51457n,
      2496n,
      2176n,
      51265n,
      55297n,
      6336n,
      6528n,
      55617n,
      6912n,
      56257n,
      55937n,
      6720n,
      7680n,
      57025n,
      57217n,
      8000n,
      56577n,
      7616n,
      7296n,
      56385n,
      5120n,
      54465n,
      54657n,
      5440n,
      55041n,
      6080n,
      5760n,
      54849n,
      53761n,
      4800n,
      4992n,
      54081n,
      4352n,
      53697n,
      53377n,
      4160n,
      61441n,
      12480n,
      12672n,
      61761n,
      13056n,
      62401n,
      62081n,
      12864n,
      13824n,
      63169n,
      63361n,
      14144n,
      62721n,
      13760n,
      13440n,
      62529n,
      15360n,
      64705n,
      64897n,
      15680n,
      65281n,
      16320n,
      16000n,
      65089n,
      64001n,
      15040n,
      15232n,
      64321n,
      14592n,
      63937n,
      63617n,
      14400n,
      10240n,
      59585n,
      59777n,
      10560n,
      60161n,
      11200n,
      10880n,
      59969n,
      60929n,
      11968n,
      12160n,
      61249n,
      11520n,
      60865n,
      60545n,
      11328n,
      58369n,
      9408n,
      9600n,
      58689n,
      9984n,
      59329n,
      59009n,
      9792n,
      8704n,
      58049n,
      58241n,
      9024n,
      57601n,
      8640n,
      8320n,
      57409n,
      40961n,
      24768n,
      24960n,
      41281n,
      25344n,
      41921n,
      41601n,
      25152n,
      26112n,
      42689n,
      42881n,
      26432n,
      42241n,
      26048n,
      25728n,
      42049n,
      27648n,
      44225n,
      44417n,
      27968n,
      44801n,
      28608n,
      28288n,
      44609n,
      43521n,
      27328n,
      27520n,
      43841n,
      26880n,
      43457n,
      43137n,
      26688n,
      30720n,
      47297n,
      47489n,
      31040n,
      47873n,
      31680n,
      31360n,
      47681n,
      48641n,
      32448n,
      32640n,
      48961n,
      32000n,
      48577n,
      48257n,
      31808n,
      46081n,
      29888n,
      30080n,
      46401n,
      30464n,
      47041n,
      46721n,
      30272n,
      29184n,
      45761n,
      45953n,
      29504n,
      45313n,
      29120n,
      28800n,
      45121n,
      20480n,
      37057n,
      37249n,
      20800n,
      37633n,
      21440n,
      21120n,
      37441n,
      38401n,
      22208n,
      22400n,
      38721n,
      21760n,
      38337n,
      38017n,
      21568n,
      39937n,
      23744n,
      23936n,
      40257n,
      24320n,
      40897n,
      40577n,
      24128n,
      23040n,
      39617n,
      39809n,
      23360n,
      39169n,
      22976n,
      22656n,
      38977n,
      34817n,
      18624n,
      18816n,
      35137n,
      19200n,
      35777n,
      35457n,
      19008n,
      19968n,
      36545n,
      36737n,
      20288n,
      36097n,
      19904n,
      19584n,
      35905n,
      17408n,
      33985n,
      34177n,
      17728n,
      34561n,
      18368n,
      18048n,
      34369n,
      33281n,
      17088n,
      17280n,
      33601n,
      16640n,
      33217n,
      32897n,
      16448n,
    ];
    let _crc = 0n;
    _indicesDo_2(
      _self,
      sl.annotateFunction(function (_index) {
        /* Statements */
        let _octet = _at_2(_self, _index);
        let _tableIndex = _plusSign_2(
          _bitAnd_2(_bitXor_2(_crc, _octet), 255n),
          1n,
        );
        return _crc = _bitXor_2(
          _bitShiftRight_2(_crc, 8n),
          _at_2(_table, _tableIndex),
        );
      }, ["index"]),
    );
    return _crc;
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoCgkJCQkJc2wuaW50ZWdlcihpdGVtKQoJCQkJKQoJCQl9CgkJKTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aFunction_1(
          sl.integer(item),
        );
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["fnv1aHash"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGZudlByaW1lID0gMTY3Nzc2MTlMOyAvKiAxNmIwMTAwMDE5MyAqLwoJCWxldCBmbnZPZmZzZXRCYXNpcyA9IDIxNjYxMzYyNjFMOyAvKiAxNmI4MTFDOURDNSAqLwoJCWxldCBoYXNoID0gZm52T2Zmc2V0QmFzaXM7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJaGFzaCA6PSBoYXNoLmJpdFhvcihlYWNoKSAqIGZudlByaW1lOwoJCQloYXNoIDo9IDQyOTQ5NjcyOTVMLmJpdEFuZChoYXNoKSAvKiAxNmJGRkZGRkZGRiAqLwoJCX07CgkJaGFzaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _fnvPrime = 16777619n;
    let _fnvOffsetBasis = 2166136261n;
    let _hash = _fnvOffsetBasis;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _hash = _asterisk_2(_bitXor_2(_hash, _each), _fnvPrime);
        return _hash = _bitAnd_2(4294967295n, _hash);
      }, ["each"]),
    );
    return _hash;
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHplcm9JbmRleCA9IHNsLmFycmF5Q2hlY2tJbmRleChfc2VsZiwgX2luZGV4KTsKCQljb25zdCBhRmxvYXQgPSBzbC50b0Zsb2F0KF9hbk9iamVjdCk7CgkJaWYoemVyb0luZGV4ICE9IC0xLjAgJiYgc2wuaXNCeXRlKGFGbG9hdCkpIHsKCQkJX3NlbGZbemVyb0luZGV4XSA9IGFGbG9hdDsKCQkJcmV0dXJuIF9hbk9iamVjdDsKCQl9PgoJCXNlbGYuZXJyb3IoJ3B1dCE6IGludmFsaWQgaW5kZXggb3IgdmFsdWUgbm90IGEgYnl0ZScsIFtpbmRleCwgYW5PYmplY3RdKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1.0 && sl.isByte(aFloat)) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _error_3(_self, "put!: invalid index or value not a byte", [
      _index,
      _anObject,
    ]);
  }, ["self", "index", "anObject"]),
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmV2ZXJzZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVpbnQ4QXJyYXkoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvQnl0ZUFycmF5LzEKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroByteArray_1;
  }, ["unused"]),
], [
  ["storageType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknQnl0ZScKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Byte";
  }, ["unused"]),
], [
  ["utf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKAoJCQkndXRmLTE2JwoJCSkuZGVjb2RlKAoJCQlfc2VsZgoJCSkubm9ybWFsaXplKAoJCQknTkZDJwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder(
      "utf-16",
    ).decode(
      _self,
    ).normalize(
      "NFC",
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ByteArray", [[
  ["asciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYpLmFzY2lpU3RyaW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asciiString_1(_ByteArray_1(_self));
  }, ["self"]),
], [
  ["uncheckedUtf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gU3RyaW5nLmZyb21Db2RlUG9pbnQoLi4uX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return String.fromCodePoint(..._self);
  }, ["self"]),
], [
  ["utf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudW5jaGVja2VkVXRmMTZTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedUtf16String_1(_Float_1(_self));
  }, ["self"]),
], [
  ["utf8String"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYpLnV0ZjhTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _utf8String_1(_ByteArray_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ByteArray", [[
  ["ByteArray", "constantByteArray"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJeC5pc0J5dGUuaWZGYWxzZSB7CgkJCW4uZXJyb3IoJ0J5dGVBcnJheScsIFt4XSkKCQl9OwoJCXVuY2hlY2tlZEJ5dGVBcnJheShuLCB4KQoJfQ==",
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    _ifFalse_2(
      _isByte_1(_x),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_n, "ByteArray", [_x]);
      }, []),
    );
    return _uncheckedByteArray_2(_n, _x);
  }, ["n", "x"]),
], [
  ["uncheckedByteArray"],
  ["self", "aByte"],
  "eyA6c2VsZiA6YUJ5dGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBVaW50OEFycmF5KAoJCQlzbC50b0Zsb2F0KF9zZWxmKQoJCSkuZmlsbCgKCQkJc2wudG9GbG9hdChfYUJ5dGUpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aByte) {
    /* Primitive */
    return new Uint8Array(
      sl.toFloat(_self),
    ).fill(
      sl.toFloat(_aByte),
    );
  }, ["self", "aByte"]),
], [
  ["zeroByteArray"],
  ["n"],
  "eyA6biB8CgkJQnl0ZUFycmF5KG4sIDBMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ByteArray_2(_n, 0n);
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "ByteArray", [[
  ["ByteArray", "listToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6YUxpc3QgfAoJCQlsZXQgZmxvYXRMaXN0ID0gRmxvYXQoYUxpc3QpOwoJCQkoCgkJCQlmbG9hdExpc3QuaXNGbG9hdFZlY3RvciAmIHsKCQkJCQlmbG9hdExpc3QuYWxsU2F0aXNmeShpc0J5dGUvMSkKCQkJCX0KCQkJKS5pZiB7CgkJCQlmbG9hdExpc3QudW5jaGVja2VkQnl0ZUFycmF5CgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+Qnl0ZUFycmF5JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_aList) {
        /* Statements */
        let _floatList = _Float_1(_aList);
        return _if_3(
          _ampersand_2(
            _isFloatVector_1(_floatList),
            sl.annotateFunction(function () {
              /* Statements */
              return _allSatisfy_2(_floatList, _isByte_1);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedByteArray_1(_floatList);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>ByteArray");
          }, []),
        );
      }, ["aList"]),
    );
  }, ["self"]),
], [
  ["uncheckedByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVpbnQ4QXJyYXkoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@ArithmeticProgression"], "ByteArray", [[
  ["ByteArray", "arithmeticProgressionToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYuTGlzdCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ByteArray_1(_List_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ByteArray", [[
  ["base16Decode", "parseBase16"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iYXNlMTZEZWNvZGVJbnRvKAoJCQlCeXRlQXJyYXkoc2VsZi5zaXplIC8vIDJMLCAwTCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _base16DecodeInto_2(
      _self,
      _ByteArray_2(_solidusSolidus_2(_size_1(_self), 2n), 0n),
    );
  }, ["self"]),
], [
  ["base16DecodeInto"],
  ["self", "where"],
  "eyA6c2VsZiA6d2hlcmUgfAoJCTxwcmltaXRpdmU6CgkJZm9yKGxldCBpID0gMC4wOyBpIDwgX3NlbGYubGVuZ3RoOyBpKyspIHsKCQkJX3doZXJlW2ldID0gcGFyc2VJbnQoCgkJCQlfc2VsZi5zdWJzdHIoaSAqIDIuMCwgMi4wKSwKCQkJCTE2LjAKCQkJKTsKCQl9OwoJCXJldHVybiBfd2hlcmU7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _where) {
    /* Primitive */
    for (let i = 0.0; i < _self.length; i++) {
      _where[i] = parseInt(
        _self.substr(i * 2.0, 2.0),
        16.0,
      );
    }
    return _where;
  }, ["self", "where"]),
], [
  ["base64Decode", "parseBase64"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gVWludDhBcnJheS5mcm9tQmFzZTY0KAoJCQlfc2VsZiwKCQkJewoJCQkJYWxwaGFiZXQ6ICJiYXNlNjQiLAoJCQkJbGFzdENodW5rSGFuZGxpbmc6ICJzdHJpY3QiCgkJCX0KCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Uint8Array.fromBase64(
      _self,
      {
        alphabet: "base64",
        lastChunkHandling: "strict",
      },
    );
  }, ["self"]),
], [
  ["crc16"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmNyYzE2Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _crc16_1(_utf8ByteArray_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["ByteArray"], "ByteArray", [[
  ["decodeInteger"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgZiA9IHsgOm4gfAoJCQlsaXR0bGVFbmRpYW4uaWYgeyBuIC0gMUwgfSB7IGsgLSBuIH0gKiA4CgkJfTsKCQlsZXQgYW5zd2VyID0gMEw7CgkJc2VsZi53aXRoSW5kZXhEbyB7IDpuIDppIHwKCQkJbGV0IG0gPSBJbnRlZ2VyKG4pOwoJCQlhbnN3ZXIgOj0gYW5zd2VyICsgKG0gPDwgZihpKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Statements */
    let _k = _size_1(_self);
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _asterisk_2(
        _if_3(
          _littleEndian,
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_n, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_k, _n);
          }, []),
        ),
        8n,
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _answer = 0n;
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_n, _i) {
        /* Statements */
        let _m = _Integer_1(_n);
        return _answer = _plusSign_2(
          _answer,
          _lessThanSignLessThanSign_2(_m, _f_1(_i)),
        );
      }, ["n", "i"]),
    );
    return _answer;
  }, ["self", "littleEndian"]),
]]);
