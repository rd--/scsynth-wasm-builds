/*  Requires: LibraryItem  */

_declareMethodList_3(["List"], "Unicode", [[
  ["boxNotation"],
  ["self", "zeroOne"],
  "eyA6c2VsZiA6emVyb09uZSB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXNlbGYuaXNCaXRWZWN0b3IuaWYgewoJCQkJbGV0IHplcm9PbmVDb2RlID0gemVyb09uZS5jb2xsZWN0KGNvZGVQb2ludC8xKTsKCQkJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJCQl6ZXJvT25lQ29kZVtlYWNoICsgMV0KCQkJCX0udXRmMTZTdHJpbmcKCQkJfSB7CgkJCQlzZWxmLmlzQm9vbGVhblZlY3Rvci5pZiB7CgkJCQkJc2VsZi5ib29sZS5ib3hOb3RhdGlvbih6ZXJvT25lKQoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcignYm94Tm90YXRpb24nKQoJCQkJfQoJCQl9CgkJfSB7CgkJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guYm94Tm90YXRpb24oemVyb09uZSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _zeroOne) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isBitVector_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let _zeroOneCode = _collect_2(_zeroOne, _codePoint_1);
            return _utf16String_1(
              _collect_2(
                _self,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _at_2(_zeroOneCode, _plusSign_2(_each, 1n));
                }, ["each"]),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isBooleanVector_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _boxNotation_2(_boole_1(_self), _zeroOne);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "boxNotation");
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _boxNotation_2(_each, _zeroOne);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "zeroOne"]),
], [
  ["boxNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ib3hOb3RhdGlvbihbJ+KXuycgJ+KXvCddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boxNotation_2(_self, ["◻", "◼"]);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Unicode", [[
  ["unicodeItalic"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXN5c3RlbS51bmljb2RlSXRhbGljVGFibGUuYXQoc2VsZikKCQl9IHsKCQkJc2VsZi5jaGFyYWN0ZXJzLmNvbGxlY3QodW5pY29kZUl0YWxpYy8xKS5zdHJpbmdKb2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_unicodeItalicTable_1(_system), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringJoin_1(
          _collect_2(_characters_1(_self), _unicodeItalic_1),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["unicodeSubscript"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXN5c3RlbS51bmljb2RlU3Vic2NyaXB0VGFibGUuYXQoc2VsZikKCQl9IHsKCQkJc2VsZi5jaGFyYWN0ZXJzLmNvbGxlY3QodW5pY29kZVN1YnNjcmlwdC8xKS5zdHJpbmdKb2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_unicodeSubscriptTable_1(_system), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringJoin_1(
          _collect_2(_characters_1(_self), _unicodeSubscript_1),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["unicodeSuperscript"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXN5c3RlbS51bmljb2RlU3VwZXJzY3JpcHRUYWJsZS5hdChzZWxmKQoJCX0gewoJCQlzZWxmLmNoYXJhY3RlcnMuY29sbGVjdCh1bmljb2RlU3VwZXJzY3JpcHQvMSkuc3RyaW5nSm9pbgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_unicodeSuperscriptTable_1(_system), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringJoin_1(
          _collect_2(_characters_1(_self), _unicodeSuperscript_1),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Unicode", [[
  ["unicodeBoldItalicTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3VuaWNvZGVCb2xkSXRhbGljVGFibGUnKSB7CgkJCWxldCBjID0gJ2FiY2RlZmdpamtsbW5vcHFyc3R1dnd4eXpBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWicuY2hhcmFjdGVyczsKCQkJbGV0IHUgPSAn8J2SgvCdkoPwnZKE8J2ShfCdkobwnZKH8J2SiPCdkonwnZKK8J2Si/CdkozwnZKN8J2SjvCdko/wnZKQ8J2SkfCdkpLwnZKT8J2SlPCdkpXwnZKW8J2Sl/CdkpjwnZKZ8J2SmvCdkpvwnZGo8J2RqfCdkarwnZGr8J2RrPCdka3wnZGu8J2Rr/CdkbDwnZGx8J2RsvCdkbPwnZG08J2RtfCdkbbwnZG38J2RuPCdkbnwnZG68J2Ru/CdkbzwnZG98J2RvvCdkb/wnZKA8J2SgScuY2hhcmFjdGVyczsKCQkJbGV0IG0gPSBbYywgdV0udHJhbnNwb3NlOwoJCQlSZWNvcmQobSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeBoldItalicTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _characters_1(
          "abcdefgijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
        );
        let _u = _characters_1(
          "𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁",
        );
        let _m = _transpose_1([_c, _u]);
        return _Record_1(_m);
      }, []),
    );
  }, ["self"]),
], [
  ["unicodeCharacterDatabase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ1VuaWNvZGVDaGFyYWN0ZXJEYXRhYmFzZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "UnicodeCharacterDatabase");
  }, ["self"]),
], [
  ["unicodeItalicTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3VuaWNvZGVJdGFsaWNUYWJsZScpIHsKCQkJbGV0IGMgPSAnYWJjZGVmZ2lqa2xtbm9wcXJzdHV2d3h5ekFCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaaCcuY2hhcmFjdGVyczsKCQkJbGV0IHUgPSAn8J2RjvCdkY/wnZGQ8J2RkfCdkZLwnZGT8J2RlPCdkZbwnZGX8J2RmPCdkZnwnZGa8J2Rm/CdkZzwnZGd8J2RnvCdkZ/wnZGg8J2RofCdkaLwnZGj8J2RpPCdkaXwnZGm8J2Rp/CdkLTwnZC18J2QtvCdkLfwnZC48J2QufCdkLrwnZC78J2QvPCdkL3wnZC+8J2Qv/CdkYDwnZGB8J2RgvCdkYPwnZGE8J2RhfCdkYbwnZGH8J2RiPCdkYnwnZGK8J2Ri/CdkYzwnZGN4oSOJy5jaGFyYWN0ZXJzOwoJCQlsZXQgbSA9IFtjLCB1XS50cmFuc3Bvc2U7CgkJCVJlY29yZChtKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeItalicTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _characters_1(
          "abcdefgijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZh",
        );
        let _u = _characters_1(
          "𝑎𝑏𝑐𝑑𝑒𝑓𝑔𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍ℎ",
        );
        let _m = _transpose_1([_c, _u]);
        return _Record_1(_m);
      }, []),
    );
  }, ["self"]),
], [
  ["unicodeSubscriptTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3VuaWNvZGVTdWJzY3JpcHRUYWJsZScpIHsKCQkJbGV0IGMgPSAnMDEyMzQ1Njc4OSstPSgpYWVoaWprbG1ub3Byc3R1dnjJmScuY2hhcmFjdGVyczsKCQkJbGV0IHUgPSAn4oKA4oKB4oKC4oKD4oKE4oKF4oKG4oKH4oKI4oKJ4oKK4oKL4oKM4oKN4oKO4oKQ4oKR4oKV4bWi4rG84oKW4oKX4oKY4oKZ4oKS4oKa4bWj4oKb4oKc4bWk4bWl4oKT4oKUJy5jaGFyYWN0ZXJzOwoJCQlsZXQgbSA9IFtjLCB1XS50cmFuc3Bvc2U7CgkJCVJlY29yZChtKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeSubscriptTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _characters_1("0123456789+-=()aehijklmnoprstuvxə");
        let _u = _characters_1("₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓₔ");
        let _m = _transpose_1([_c, _u]);
        return _Record_1(_m);
      }, []),
    );
  }, ["self"]),
], [
  ["unicodeSuperscriptTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3VuaWNvZGVTdXBlcnNjcmlwdFRhYmxlJykgewoJCQlsZXQgYyA9ICcwMTIzNDU2Nzg5Ky09KClhYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ekdISUxOUlVZJy5jaGFyYWN0ZXJzOwoJCQlsZXQgdSA9ICfigbDCucKywrPigbTigbXigbbigbfigbjigbnigbrigbvigbzigb3igb7htYPhtYfhtpzhtYjhtYnhtqDhtY3KsOKBscqy4bWPy6HhtZDigb/htZLhtZbwkJ6lyrPLouG1l+G1mOG1m8q3y6PKuOG2u/CQnpLwkJ6W4bam4bar4baw8JCequG2uPCQnrInLmNoYXJhY3RlcnM7CgkJCWxldCBtID0gW2MsIHVdLnRyYW5zcG9zZTsKCQkJUmVjb3JkKG0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeSuperscriptTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _characters_1(
          "0123456789+-=()abcdefghijklmnopqrstuvwxyzGHILNRUY",
        );
        let _u = _characters_1(
          "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖ𐞥ʳˢᵗᵘᵛʷˣʸᶻ𐞒𐞖ᶦᶫᶰ𐞪ᶸ𐞲",
        );
        let _m = _transpose_1([_c, _u]);
        return _Record_1(_m);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Unicode", [[
  ["englishStopWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ0VuZ2xpc2hTdG9wV29yZHMnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "EnglishStopWords");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "UnicodeCharacterDatabase"],
      ["category", "Text/Encoding"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/text/unicode/unicode-character-table.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "EnglishStopWords"],
      ["category", "Text/Analysis"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/text/stopwords-mathematica.text",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
