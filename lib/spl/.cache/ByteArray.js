sl.addType(
  true,
  "ByteArray",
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
);

sl.copyTraitMethodsToType(
  "@Object",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@New",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Store",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Do",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@At",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Put",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "ByteArray",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "ByteArray",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("utf-8").decode(_self).normalize("NFC");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new TextDecoder('utf-8').decode(_self).normalize('NFC');\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "utf8String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("utf-8").decode(_self).normalize("NFC");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new TextDecoder('utf-8').decode(_self).normalize('NFC');\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "asciiString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("ascii").decode(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new TextDecoder('ascii').decode(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "base16Encode",
  ["self"],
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
  "{ :self |\n\t\tlet map = '0123456789ABCDEF'.asciiByteArray;\n\t\tlet array = ByteArray(self.size * 2, 0);\n\t\tlet index = 1;\n\t\tself.do { :each |\n\t\t\tarray[index] := map[each.bitShiftRight(4) + 1];\n\t\t\tarray[index + 1] := map[each.bitAnd(15) + 1];\n\t\t\tindex := index + 2\n\t\t};\n\t\tarray.asciiString\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "base64Encode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const binaryString = Array.from(_self, function (x) {
      return String.fromCodePoint(x);
    }).join("");
    return btoa(binaryString);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst binaryString = Array.from(_self, function(x) {\n\t\t\treturn String.fromCodePoint(x)\n\t\t}).join('');\n\t\treturn btoa(binaryString);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "bitCount",
  ["self"],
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
  "{ :self |\n\t\tlet answer = 0;\n\t\tself.do { :each |\n\t\t\tanswer := answer + each.bitCount\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _integerString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringUsing(integerString/1)\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "crc16",
  ["self"],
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
  "{ :self |\n\t\tlet table = [\n\t\t\t16b0000 16bC0C1 16bC181 16b0140 16bC301 16b03C0 16b0280 16bC241\n\t\t\t16bC601 16b06C0 16b0780 16bC741 16b0500 16bC5C1 16bC481 16b0440\n\t\t\t16bCC01 16b0CC0 16b0D80 16bCD41 16b0F00 16bCFC1 16bCE81 16b0E40\n\t\t\t16b0A00 16bCAC1 16bCB81 16b0B40 16bC901 16b09C0 16b0880 16bC841\n\t\t\t16bD801 16b18C0 16b1980 16bD941 16b1B00 16bDBC1 16bDA81 16b1A40\n\t\t\t16b1E00 16bDEC1 16bDF81 16b1F40 16bDD01 16b1DC0 16b1C80 16bDC41\n\t\t\t16b1400 16bD4C1 16bD581 16b1540 16bD701 16b17C0 16b1680 16bD641\n\t\t\t16bD201 16b12C0 16b1380 16bD341 16b1100 16bD1C1 16bD081 16b1040\n\t\t\t16bF001 16b30C0 16b3180 16bF141 16b3300 16bF3C1 16bF281 16b3240\n\t\t\t16b3600 16bF6C1 16bF781 16b3740 16bF501 16b35C0 16b3480 16bF441\n\t\t\t16b3C00 16bFCC1 16bFD81 16b3D40 16bFF01 16b3FC0 16b3E80 16bFE41\n\t\t\t16bFA01 16b3AC0 16b3B80 16bFB41 16b3900 16bF9C1 16bF881 16b3840\n\t\t\t16b2800 16bE8C1 16bE981 16b2940 16bEB01 16b2BC0 16b2A80 16bEA41\n\t\t\t16bEE01 16b2EC0 16b2F80 16bEF41 16b2D00 16bEDC1 16bEC81 16b2C40\n\t\t\t16bE401 16b24C0 16b2580 16bE541 16b2700 16bE7C1 16bE681 16b2640\n\t\t\t16b2200 16bE2C1 16bE381 16b2340 16bE101 16b21C0 16b2080 16bE041\n\t\t\t16bA001 16b60C0 16b6180 16bA141 16b6300 16bA3C1 16bA281 16b6240\n\t\t\t16b6600 16bA6C1 16bA781 16b6740 16bA501 16b65C0 16b6480 16bA441\n\t\t\t16b6C00 16bACC1 16bAD81 16b6D40 16bAF01 16b6FC0 16b6E80 16bAE41\n\t\t\t16bAA01 16b6AC0 16b6B80 16bAB41 16b6900 16bA9C1 16bA881 16b6840\n\t\t\t16b7800 16bB8C1 16bB981 16b7940 16bBB01 16b7BC0 16b7A80 16bBA41\n\t\t\t16bBE01 16b7EC0 16b7F80 16bBF41 16b7D00 16bBDC1 16bBC81 16b7C40\n\t\t\t16bB401 16b74C0 16b7580 16bB541 16b7700 16bB7C1 16bB681 16b7640\n\t\t\t16b7200 16bB2C1 16bB381 16b7340 16bB101 16b71C0 16b7080 16bB041\n\t\t\t16b5000 16b90C1 16b9181 16b5140 16b9301 16b53C0 16b5280 16b9241\n\t\t\t16b9601 16b56C0 16b5780 16b9741 16b5500 16b95C1 16b9481 16b5440\n\t\t\t16b9C01 16b5CC0 16b5D80 16b9D41 16b5F00 16b9FC1 16b9E81 16b5E40\n\t\t\t16b5A00 16b9AC1 16b9B81 16b5B40 16b9901 16b59C0 16b5880 16b9841\n\t\t\t16b8801 16b48C0 16b4980 16b8941 16b4B00 16b8BC1 16b8A81 16b4A40\n\t\t\t16b4E00 16b8EC1 16b8F81 16b4F40 16b8D01 16b4DC0 16b4C80 16b8C41\n\t\t\t16b4400 16b84C1 16b8581 16b4540 16b8701 16b47C0 16b4680 16b8641\n\t\t\t16b8201 16b42C0 16b4380 16b8341 16b4100 16b81C1 16b8081 16b4040\n\t\t];\n\t\tlet crc = 0;\n\t\tself.indicesDo { :index |\n\t\t\tlet octet = self[index];\n\t\t\tlet tableIndex = crc.bitXor(octet).bitAnd(16bFF) + 1;\n\t\t\tcrc := crc.bitShiftRight(8).bitXor(table[tableIndex])\n\t\t};\n\t\tcrc\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "fnv1aHash",
  ["self"],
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
    return _normalInteger_1(_hash);
  }, ["self"]),
  "{ :self |\n\t\tlet fnvPrime = 16777619L; /* 16b01000193 */\n\t\tlet fnvOffsetBasis = 2166136261L; /* 16b811C9DC5 */\n\t\tlet hash = fnvOffsetBasis;\n\t\tself.do { :each |\n\t\t\thash := hash.bitXor(each) * fnvPrime;\n\t\t\thash := 4294967295L.bitAnd(hash) /* 16bFFFFFFFF */\n\t\t};\n\t\thash.normalInteger\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "putInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    const aFloat = sl.toFloat(_anObject);
    if (zeroIndex != -1 && sl.isByte(aFloat)) {
      _self[zeroIndex] = aFloat;
      return _anObject;
    }
    /* Statements */
    return _error_2(_self, "put!: invalid index or value not a byte");
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.arrayCheckIndex(_self, _index);\n\t\tconst aFloat = sl.toFloat(_anObject);\n\t\tif(zeroIndex != -1 && sl.isByte(aFloat)) {\n\t\t\t_self[zeroIndex] = aFloat;\n\t\t\treturn _anObject;\n\t\t}>\n\t\tself.error('put!: invalid index or value not a byte')\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Uint8Array(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _zeroByteArray_1;
  }, ["unused"]),
  "{ :unused |\n\t\tzeroByteArray/1\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "storageType",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Byte";
  }, ["unused"]),
  "{ :unused |\n\t\t'Byte'\n\t}",
);

sl.addMethodToExistingType(
  "ByteArray",
  "ByteArray",
  "utf16String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new TextDecoder("utf-16").decode(_self).normalize("NFC");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new TextDecoder('utf-16').decode(_self).normalize('NFC');\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "asciiString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asciiString_1(_ByteArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tByteArray(self).asciiString\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "uncheckedUtf16String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return String.fromCodePoint(..._self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn String.fromCodePoint(..._self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "utf16String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedUtf16String_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).uncheckedUtf16String\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "utf8String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _utf8String_1(_ByteArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tByteArray(self).utf8String\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ByteArray",
  "ByteArray",
  ["n", "x"],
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
  "{ :n :x |\n\t\tx.isByte.ifFalse {\n\t\t\tn.error('ByteArray', [x])\n\t\t};\n\t\tuncheckedByteArray(n, x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ByteArray",
  "ByteArray",
  ["n", "x"],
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
  "{ :n :x |\n\t\tx.isByte.ifFalse {\n\t\t\tn.error('ByteArray', [x])\n\t\t};\n\t\tuncheckedByteArray(n, x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ByteArray",
  "constantByteArray",
  ["n", "x"],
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
  "{ :n :x |\n\t\tx.isByte.ifFalse {\n\t\t\tn.error('ByteArray', [x])\n\t\t};\n\t\tuncheckedByteArray(n, x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ByteArray",
  "constantByteArray",
  ["n", "x"],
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
  "{ :n :x |\n\t\tx.isByte.ifFalse {\n\t\t\tn.error('ByteArray', [x])\n\t\t};\n\t\tuncheckedByteArray(n, x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ByteArray",
  "uncheckedByteArray",
  ["self", "aByte"],
  sl.annotateFunction(function (_self, _aByte) {
    /* Primitive */
    return new Uint8Array(Number(_self)).fill(Number(_aByte));
  }, ["self", "aByte"]),
  "{ :self :aByte |\n\t\t<primitive:\n\t\treturn new Uint8Array(Number(_self)).fill(Number(_aByte));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ByteArray",
  "uncheckedByteArray",
  ["self", "aByte"],
  sl.annotateFunction(function (_self, _aByte) {
    /* Primitive */
    return new Uint8Array(Number(_self)).fill(Number(_aByte));
  }, ["self", "aByte"]),
  "{ :self :aByte |\n\t\t<primitive:\n\t\treturn new Uint8Array(Number(_self)).fill(Number(_aByte));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ByteArray",
  "zeroByteArray",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ByteArray_2(_n, 0n);
  }, ["n"]),
  "{ :n |\n\t\tByteArray(n, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ByteArray",
  "zeroByteArray",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ByteArray_2(_n, 0n);
  }, ["n"]),
  "{ :n |\n\t\tByteArray(n, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "ByteArray",
  ["self"],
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
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\t(\n\t\t\t\tfloatList.isFloatVector & {\n\t\t\t\t\tfloatList.allSatisfy(isByte/1)\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\tfloatList.uncheckedByteArray\n\t\t\t} {\n\t\t\t\tself.error('List>>ByteArray')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "listToByteArray",
  ["self"],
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
  "{ :self |\n\t\tself.atVectorOrElementwise { :aList |\n\t\t\tlet floatList = Float(aList);\n\t\t\t(\n\t\t\t\tfloatList.isFloatVector & {\n\t\t\t\t\tfloatList.allSatisfy(isByte/1)\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\tfloatList.uncheckedByteArray\n\t\t\t} {\n\t\t\t\tself.error('List>>ByteArray')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ByteArray",
  "uncheckedByteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Uint8Array(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ArithmeticProgression",
  "ByteArray",
  "ByteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ByteArray_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tByteArray(self.List)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ArithmeticProgression",
  "ByteArray",
  "arithmeticProgressionToByteArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ByteArray_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tByteArray(self.List)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "base16Decode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _base16DecodeInto_2(
      _self,
      _ByteArray_2(_solidusSolidus_2(_size_1(_self), 2n), 0n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.base16DecodeInto(\n\t\t\tByteArray(self.size // 2L, 0L)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "parseBase16",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _base16DecodeInto_2(
      _self,
      _ByteArray_2(_solidusSolidus_2(_size_1(_self), 2n), 0n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.base16DecodeInto(\n\t\t\tByteArray(self.size // 2L, 0L)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "base16DecodeInto",
  ["self", "where"],
  sl.annotateFunction(function (_self, _where) {
    /* Primitive */
    for (let i = 0; i < _self.length; i++) {
      _where[i] = parseInt(_self.substr(i * 2, 2), 16);
    }
    return _where;
  }, ["self", "where"]),
  "{ :self :where |\n\t\t<primitive:\n\t\tfor(let i = 0; i < _self.length; i++) {\n\t\t\t_where[i] = parseInt(_self.substr(i * 2, 2), 16);\n\t\t};\n\t\treturn _where;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "base64Decode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const binaryString = atob(_self);
    return Uint8Array.from(binaryString, function (m) {
      return m.codePointAt(0);
    });
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst binaryString = atob(_self);\n\t\treturn Uint8Array.from(binaryString, function(m) {\n\t\t\treturn m.codePointAt(0)\n\t\t});\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "parseBase64",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const binaryString = atob(_self);
    return Uint8Array.from(binaryString, function (m) {
      return m.codePointAt(0);
    });
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst binaryString = atob(_self);\n\t\treturn Uint8Array.from(binaryString, function(m) {\n\t\t\treturn m.codePointAt(0)\n\t\t});\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ByteArray",
  "crc16",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _crc16_1(_utf8ByteArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.utf8ByteArray.crc16\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "ByteArray",
  "decodeInteger",
  ["self", "littleEndian"],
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
  "{ :self :littleEndian |\n\t\tlet k = self.size;\n\t\tlet f = { :n |\n\t\t\tlittleEndian.if { n - 1L } { k - n } * 8\n\t\t};\n\t\tlet answer = 0L;\n\t\tself.withIndexDo { :n :i |\n\t\t\tlet m = Integer(n);\n\t\t\tanswer := answer + (m << f(i))\n\t\t};\n\t\tanswer\n\t}",
);
