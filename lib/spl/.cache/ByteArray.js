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
  ["ByteArray", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["String", "utf8String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKCd1dGYtOCcpLmRlY29kZShwMSkubm9ybWFsaXplKCdORkMnKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new TextDecoder("utf-8").decode(p1).normalize("NFC");
  },
], [
  ["asciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKCdhc2NpaScpLmRlY29kZShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new TextDecoder("ascii").decode(p1);
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CS8qIChCeXRlQXJyYXksIEludGVnZXIpIC0+IE1heWJlIEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2luZGV4OwoJCWNvbnN0IHplcm9JbmRleCA9IHNsLmFycmF5Q2hlY2tJbmRleChwMSwgcDIpOwoJCWlmKHplcm9JbmRleCAhPSAtMS4wKSB7CgkJCXJldHVybiBCaWdJbnQocDFbemVyb0luZGV4XSk7CgkJfQoJCT4KCQlpZkFic2VudCgpCgl9",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = sl.arrayCheckIndex(p1, p2);
    if (zeroIndex != -1.0) {
      return BigInt(p1[zeroIndex]);
    }
    return _ifAbsent_0();
  },
], [
  ["base16Encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hcCA9ICcwMTIzNDU2Nzg5QUJDREVGJy5hc2NpaUJ5dGVBcnJheTsKCQlsZXQgYXJyYXkgPSBCeXRlQXJyYXkoc2VsZi5zaXplICogMkwsIDBMKTsKCQlsZXQgaW5kZXggPSAxTDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhcnJheVtpbmRleF0gOj0gbWFwW2VhY2guYml0U2hpZnRSaWdodCg0TCkgKyAxTF07CgkJCWFycmF5W2luZGV4ICsgMUxdIDo9IG1hcFtlYWNoLmJpdEFuZCgxNUwpICsgMUxdOwoJCQlpbmRleCA6PSBpbmRleCArIDJMCgkJfTsKCQlhcnJheS5hc2NpaVN0cmluZwoJfQ==",
  function (_self) {
    let _map = _asciiByteArray_1("0123456789ABCDEF");
    let _array = _ByteArray_2(_asterisk_2(_size_1(_self), 2n), 0n);
    let _index = 1n;
    _do_2(_self, function (_each) {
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
    });
    return _asciiString_1(_array);
  },
], [
  ["base64Encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudG9CYXNlNjQoCgkJCXsKCQkJCWFscGhhYmV0OiAiYmFzZTY0IiwKCQkJCW9taXRQYWRkaW5nOiBmYWxzZQoJCQl9CgkJKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.toBase64(
      {
        alphabet: "base64",
        omitPadding: false,
      },
    );
  },
], [
  ["bitCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyBlYWNoLmJpdENvdW50CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = 0n;
    _do_2(_self, function (_each) {
      return _answer = _plusSign_2(_answer, _bitCount_1(_each));
    });
    return _answer;
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChCeXRlQXJyYXksIEZ1bmN0aW9uKSAtPiBCeXRlQXJyYXkgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8xOwoJCWNvbnN0IGYgPSAoaXRlbSwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpID0+IE51bWJlcihwMihCaWdJbnQoaXRlbSkpKTsKCQlyZXR1cm4gcDEubWFwKGYpOwoJCT4KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => Number(p2(BigInt(item)));
    return p1.map(f);
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGludGVnZXJTdHJpbmcvMSkKCX0=",
  function (_self) {
    return _storeStringUsing_2(_self, _integerString_1);
  },
], [
  ["crc16"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhYmxlID0gWwoJCQkxNmIwMDAwIDE2YkMwQzEgMTZiQzE4MSAxNmIwMTQwIDE2YkMzMDEgMTZiMDNDMCAxNmIwMjgwIDE2YkMyNDEKCQkJMTZiQzYwMSAxNmIwNkMwIDE2YjA3ODAgMTZiQzc0MSAxNmIwNTAwIDE2YkM1QzEgMTZiQzQ4MSAxNmIwNDQwCgkJCTE2YkNDMDEgMTZiMENDMCAxNmIwRDgwIDE2YkNENDEgMTZiMEYwMCAxNmJDRkMxIDE2YkNFODEgMTZiMEU0MAoJCQkxNmIwQTAwIDE2YkNBQzEgMTZiQ0I4MSAxNmIwQjQwIDE2YkM5MDEgMTZiMDlDMCAxNmIwODgwIDE2YkM4NDEKCQkJMTZiRDgwMSAxNmIxOEMwIDE2YjE5ODAgMTZiRDk0MSAxNmIxQjAwIDE2YkRCQzEgMTZiREE4MSAxNmIxQTQwCgkJCTE2YjFFMDAgMTZiREVDMSAxNmJERjgxIDE2YjFGNDAgMTZiREQwMSAxNmIxREMwIDE2YjFDODAgMTZiREM0MQoJCQkxNmIxNDAwIDE2YkQ0QzEgMTZiRDU4MSAxNmIxNTQwIDE2YkQ3MDEgMTZiMTdDMCAxNmIxNjgwIDE2YkQ2NDEKCQkJMTZiRDIwMSAxNmIxMkMwIDE2YjEzODAgMTZiRDM0MSAxNmIxMTAwIDE2YkQxQzEgMTZiRDA4MSAxNmIxMDQwCgkJCTE2YkYwMDEgMTZiMzBDMCAxNmIzMTgwIDE2YkYxNDEgMTZiMzMwMCAxNmJGM0MxIDE2YkYyODEgMTZiMzI0MAoJCQkxNmIzNjAwIDE2YkY2QzEgMTZiRjc4MSAxNmIzNzQwIDE2YkY1MDEgMTZiMzVDMCAxNmIzNDgwIDE2YkY0NDEKCQkJMTZiM0MwMCAxNmJGQ0MxIDE2YkZEODEgMTZiM0Q0MCAxNmJGRjAxIDE2YjNGQzAgMTZiM0U4MCAxNmJGRTQxCgkJCTE2YkZBMDEgMTZiM0FDMCAxNmIzQjgwIDE2YkZCNDEgMTZiMzkwMCAxNmJGOUMxIDE2YkY4ODEgMTZiMzg0MAoJCQkxNmIyODAwIDE2YkU4QzEgMTZiRTk4MSAxNmIyOTQwIDE2YkVCMDEgMTZiMkJDMCAxNmIyQTgwIDE2YkVBNDEKCQkJMTZiRUUwMSAxNmIyRUMwIDE2YjJGODAgMTZiRUY0MSAxNmIyRDAwIDE2YkVEQzEgMTZiRUM4MSAxNmIyQzQwCgkJCTE2YkU0MDEgMTZiMjRDMCAxNmIyNTgwIDE2YkU1NDEgMTZiMjcwMCAxNmJFN0MxIDE2YkU2ODEgMTZiMjY0MAoJCQkxNmIyMjAwIDE2YkUyQzEgMTZiRTM4MSAxNmIyMzQwIDE2YkUxMDEgMTZiMjFDMCAxNmIyMDgwIDE2YkUwNDEKCQkJMTZiQTAwMSAxNmI2MEMwIDE2YjYxODAgMTZiQTE0MSAxNmI2MzAwIDE2YkEzQzEgMTZiQTI4MSAxNmI2MjQwCgkJCTE2YjY2MDAgMTZiQTZDMSAxNmJBNzgxIDE2YjY3NDAgMTZiQTUwMSAxNmI2NUMwIDE2YjY0ODAgMTZiQTQ0MQoJCQkxNmI2QzAwIDE2YkFDQzEgMTZiQUQ4MSAxNmI2RDQwIDE2YkFGMDEgMTZiNkZDMCAxNmI2RTgwIDE2YkFFNDEKCQkJMTZiQUEwMSAxNmI2QUMwIDE2YjZCODAgMTZiQUI0MSAxNmI2OTAwIDE2YkE5QzEgMTZiQTg4MSAxNmI2ODQwCgkJCTE2Yjc4MDAgMTZiQjhDMSAxNmJCOTgxIDE2Yjc5NDAgMTZiQkIwMSAxNmI3QkMwIDE2YjdBODAgMTZiQkE0MQoJCQkxNmJCRTAxIDE2YjdFQzAgMTZiN0Y4MCAxNmJCRjQxIDE2YjdEMDAgMTZiQkRDMSAxNmJCQzgxIDE2YjdDNDAKCQkJMTZiQjQwMSAxNmI3NEMwIDE2Yjc1ODAgMTZiQjU0MSAxNmI3NzAwIDE2YkI3QzEgMTZiQjY4MSAxNmI3NjQwCgkJCTE2YjcyMDAgMTZiQjJDMSAxNmJCMzgxIDE2YjczNDAgMTZiQjEwMSAxNmI3MUMwIDE2YjcwODAgMTZiQjA0MQoJCQkxNmI1MDAwIDE2YjkwQzEgMTZiOTE4MSAxNmI1MTQwIDE2YjkzMDEgMTZiNTNDMCAxNmI1MjgwIDE2YjkyNDEKCQkJMTZiOTYwMSAxNmI1NkMwIDE2YjU3ODAgMTZiOTc0MSAxNmI1NTAwIDE2Yjk1QzEgMTZiOTQ4MSAxNmI1NDQwCgkJCTE2YjlDMDEgMTZiNUNDMCAxNmI1RDgwIDE2YjlENDEgMTZiNUYwMCAxNmI5RkMxIDE2YjlFODEgMTZiNUU0MAoJCQkxNmI1QTAwIDE2YjlBQzEgMTZiOUI4MSAxNmI1QjQwIDE2Yjk5MDEgMTZiNTlDMCAxNmI1ODgwIDE2Yjk4NDEKCQkJMTZiODgwMSAxNmI0OEMwIDE2YjQ5ODAgMTZiODk0MSAxNmI0QjAwIDE2YjhCQzEgMTZiOEE4MSAxNmI0QTQwCgkJCTE2YjRFMDAgMTZiOEVDMSAxNmI4RjgxIDE2YjRGNDAgMTZiOEQwMSAxNmI0REMwIDE2YjRDODAgMTZiOEM0MQoJCQkxNmI0NDAwIDE2Yjg0QzEgMTZiODU4MSAxNmI0NTQwIDE2Yjg3MDEgMTZiNDdDMCAxNmI0NjgwIDE2Yjg2NDEKCQkJMTZiODIwMSAxNmI0MkMwIDE2YjQzODAgMTZiODM0MSAxNmI0MTAwIDE2YjgxQzEgMTZiODA4MSAxNmI0MDQwCgkJXTsKCQlsZXQgY3JjID0gMEw7CgkJc2VsZi5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlsZXQgb2N0ZXQgPSBzZWxmW2luZGV4XTsKCQkJbGV0IHRhYmxlSW5kZXggPSBjcmMuYml0WG9yKG9jdGV0KS5iaXRBbmQoMTZiRkYpICsgMUw7CgkJCWNyYyA6PSBjcmMuYml0U2hpZnRSaWdodCg4TCkuYml0WG9yKHRhYmxlW3RhYmxlSW5kZXhdKQoJCX07CgkJY3JjCgl9",
  function (_self) {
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
    _indicesDo_2(_self, function (_index) {
      let _octet = _at_2(_self, _index);
      let _tableIndex = _plusSign_2(
        _bitAnd_2(_bitXor_2(_crc, _octet), 255n),
        1n,
      );
      return _crc = _bitXor_2(
        _bitShiftRight_2(_crc, 8n),
        _at_2(_table, _tableIndex),
      );
    });
    return _crc;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gKGl0ZW0sIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSA9PiBwMihCaWdJbnQoaXRlbSkpOwoJCXAxLmZvckVhY2goZik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => p2(BigInt(item));
    p1.forEach(f);
    return null;
  },
], [
  ["fnv1aHash"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGZudlByaW1lID0gMTY3Nzc2MTlMOyAvKiAxNmIwMTAwMDE5MyAqLwoJCWxldCBmbnZPZmZzZXRCYXNpcyA9IDIxNjYxMzYyNjFMOyAvKiAxNmI4MTFDOURDNSAqLwoJCWxldCBoYXNoID0gZm52T2Zmc2V0QmFzaXM7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJaGFzaCA6PSBoYXNoLmJpdFhvcihlYWNoKSAqIGZudlByaW1lOwoJCQloYXNoIDo9IDQyOTQ5NjcyOTVMLmJpdEFuZChoYXNoKSAvKiAxNmJGRkZGRkZGRiAqLwoJCX07CgkJaGFzaAoJfQ==",
  function (_self) {
    let _fnvPrime = 16777619n;
    let _fnvOffsetBasis = 2166136261n;
    let _hash = _fnvOffsetBasis;
    _do_2(_self, function (_each) {
      _hash = _asterisk_2(_bitXor_2(_hash, _each), _fnvPrime);
      return _hash = _bitAnd_2(4294967295n, _hash);
    });
    return _hash;
  },
], [
  ["putInPlace"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggSW50ZWdlciA6dmFsdWUgSW50ZWdlciB8CgkJc2VsZi51bmNoZWNrZWRQdXRCeXRlIShpbmRleCwgdmFsdWUpCgl9",
  function (_self, _index, _value) {
    _index = _Integer_1(_index);
    _value = _Integer_1(_value);
    return _uncheckedPutByteInPlace_3(_self, _index, _value);
  },
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gQnl0ZUFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmV2ZXJzZSgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.reverse();
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gQnl0ZUFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IFVpbnQ4QXJyYXkocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return new Uint8Array(p1);
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl6ZXJvQnl0ZUFycmF5LzEKCX0=",
  function (_unused) {
    return _zeroByteArray_1;
  },
], [
  ["storageType"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknQnl0ZScKCX0=",
  function (_unused) {
    return "Byte";
  },
], [
  ["utf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJ5dGVBcnJheSkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IFRleHREZWNvZGVyKCd1dGYtMTYnKS5kZWNvZGUocDEpLm5vcm1hbGl6ZSgnTkZDJyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new TextDecoder("utf-16").decode(p1).normalize("NFC");
  },
]]);
_declareMethodList_3(["List"], "ByteArray", [[
  ["asciiString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYpLmFzY2lpU3RyaW5nCgl9",
  function (_self) {
    return _asciiString_1(_ByteArray_1(_self));
  },
], [
  ["uncheckedUtf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXJbXSkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gU3RyaW5nLmZyb21Db2RlUG9pbnQoLi4ucDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return String.fromCodePoint(...p1);
  },
], [
  ["utf16String"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudW5jaGVja2VkVXRmMTZTdHJpbmcKCX0=",
  function (_self) {
    return _uncheckedUtf16String_1(_Float_1(_self));
  },
], [
  ["utf8String"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYpLnV0ZjhTdHJpbmcKCX0=",
  function (_self) {
    return _utf8String_1(_ByteArray_1(_self));
  },
]]);
_declareMethodList_3(["Integer"], "ByteArray", [[
  ["ByteArray", "constantByteArray"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJeC5pc0J5dGUuaWZGYWxzZSB7CgkJCW4uZXJyb3IoJ0J5dGVBcnJheScsIFt4XSkKCQl9OwoJCXVuY2hlY2tlZEJ5dGVBcnJheShuLCB4KQoJfQ==",
  function (_n, _x) {
    _ifFalse_2(_isByte_1(_x), function () {
      return _error_3(_n, "ByteArray", [_x]);
    });
    return _uncheckedByteArray_2(_n, _x);
  },
], [
  ["uncheckedByteArray"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlyZXR1cm4gbmV3IFVpbnQ4QXJyYXkoTnVtYmVyKHAxKSkuZmlsbChOdW1iZXIocDIpKTsKCQk+Cgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return new Uint8Array(Number(p1)).fill(Number(p2));
  },
], [
  ["zeroByteArray"],
  ["n"],
  "eyA6biB8CgkJQnl0ZUFycmF5KG4sIDBMKQoJfQ==",
  function (_n) {
    return _ByteArray_2(_n, 0n);
  },
]]);
_declareMethodList_3(["List"], "ByteArray", [[
  ["ByteArray", "listToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diBGbG9hdFZlY3RvciB8CgkJCXYuYWxsU2F0aXNmeShpc0J5dGUvMSkuaWYgewoJCQkJdi51bmNoZWNrZWRCeXRlQXJyYXkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdMaXN0Pj5CeXRlQXJyYXknKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_v) {
      _v = _FloatVector_1(_v);
      return _if_3(_allSatisfy_2(_v, _isByte_1), function () {
        return _uncheckedByteArray_1(_v);
      }, function () {
        return _error_2(_self, "List>>ByteArray");
      });
    });
  },
], [
  ["uncheckedByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0W10pIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIG5ldyBVaW50OEFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Uint8Array(p1);
  },
]]);
_declareMethodList_3(["@ArithmeticProgression"], "ByteArray", [[
  ["ByteArray", "arithmeticProgressionToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJQnl0ZUFycmF5KHNlbGYuTGlzdCkKCX0=",
  function (_self) {
    return _ByteArray_1(_List_1(_self));
  },
]]);
_declareMethodList_3(["String"], "ByteArray", [[
  ["base16Decode", "parseBase16"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iYXNlMTZEZWNvZGVJbnRvKAoJCQlCeXRlQXJyYXkoc2VsZi5zaXplIC8vIDJMLCAwTCkKCQkpCgl9",
  function (_self) {
    return _base16DecodeInto_2(
      _self,
      _ByteArray_2(_solidusSolidus_2(_size_1(_self), 2n), 0n),
    );
  },
], [
  ["base16DecodeInto"],
  ["self", "where"],
  "eyA6c2VsZiA6d2hlcmUgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF93aGVyZTsKCQlmb3IobGV0IGkgPSAwLjA7IGkgPCBwMS5sZW5ndGg7IGkrKykgewoJCQlwMltpXSA9IHBhcnNlSW50KAoJCQkJcDEuc3Vic3RyKGkgKiAyLjAsIDIuMCksCgkJCQkxNi4wCgkJCSk7CgkJfTsKCQk+CgkJd2hlcmUKCX0=",
  function (_self, _where) {
    const p1 = _self;
    const p2 = _where;
    for (let i = 0.0; i < p1.length; i++) {
      p2[i] = parseInt(
        p1.substr(i * 2.0, 2.0),
        16.0,
      );
    }
    return _where;
  },
], [
  ["base64Decode", "parseBase64"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQnl0ZUFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gVWludDhBcnJheS5mcm9tQmFzZTY0KAoJCQlwMSwKCQkJewoJCQkJYWxwaGFiZXQ6ICJiYXNlNjQiLAoJCQkJbGFzdENodW5rSGFuZGxpbmc6ICJzdHJpY3QiCgkJCX0KCQkpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Uint8Array.fromBase64(
      p1,
      {
        alphabet: "base64",
        lastChunkHandling: "strict",
      },
    );
  },
], [
  ["crc16"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmNyYzE2Cgl9",
  function (_self) {
    return _crc16_1(_utf8ByteArray_1(_self));
  },
]]);
_declareMethodList_3(["ByteArray"], "ByteArray", [[
  ["decodeInteger"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgZiA9IHsgOm4gfAoJCQlsaXR0bGVFbmRpYW4uaWYgeyBuIC0gMUwgfSB7IGsgLSBuIH0gKiA4TAoJCX07CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYud2l0aEluZGV4RG8geyA6biA6aSB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyAobiA8PCBmKGkpKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _littleEndian) {
    let _k = _size_1(_self);
    let _f_1 = function (_n) {
      return _asterisk_2(
        _if_3(_littleEndian, function () {
          return _hyphenMinus_2(_n, 1n);
        }, function () {
          return _hyphenMinus_2(_k, _n);
        }),
        8n,
      );
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    let _answer = 0n;
    _withIndexDo_2(_self, function (_n, _i) {
      return _answer = _plusSign_2(
        _answer,
        _lessThanSignLessThanSign_2(_n, _f_1(_i)),
      );
    });
    return _answer;
  },
]]);
