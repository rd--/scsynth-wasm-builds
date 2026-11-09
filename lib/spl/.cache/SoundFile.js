sl.addType(
  true,
  "SoundFile",
  "SoundFile",
  ["@Object", "@Equal"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SoundFile",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SoundFile",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "allocSendMessage",
  ["self", "bufferNumber"],
  sl.annotateFunction(function (_self, _bufferNumber) {
    /* Primitive */
    return sc.b_allocMemcpyFloat32Array(
      _bufferNumber,
      _self.numberOfFrames,
      _self.numberOfChannels,
      _self.sampleRate,
      _self.interleavedData,
    );
  }, ["self", "bufferNumber"]),
  "{ :self :bufferNumber |\n\t\t<primitive:\n\t\treturn sc.b_allocMemcpyFloat32Array(\n\t\t\t_bufferNumber,\n\t\t\t_self.numberOfFrames,\n\t\t\t_self.numberOfChannels,\n\t\t\t_self.sampleRate,\n\t\t\t_self.interleavedData\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "channelData",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_index) - 1;
    return _self.channelData(zeroIndex);
  }, ["self", "index"]),
  "{ :self :index |\n\t\t<primitive:\n\t\tconst zeroIndex = sl.toFloat(_index) - 1;\n\t\treturn _self.channelData(zeroIndex);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "interleavedData",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.interleavedData;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.interleavedData;>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "numberOfChannels",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numberOfChannels;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.numberOfChannels;>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "numberOfFrames",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numberOfFrames;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.numberOfFrames;>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "interleavedData",
      "numberOfChannels",
      "numberOfFrames",
      "sampleRate",
      "url",
    ];
  }, ["self"]),
  "{ :self |\n\t\t['interleavedData', 'numberOfChannels', 'numberOfFrames', 'sampleRate', 'url']\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "sampleRate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sampleRate;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.sampleRate;>\n\t}",
);

sl.addMethodToExistingType(
  "SoundFile",
  "SoundFile",
  "url",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.url;>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ArrayBuffer",
  "SoundFile",
  "SoundFile",
  ["self", "url"],
  sl.annotateFunction(function (_self, _url) {
    /* Primitive */
    return sc.arrayBufferToSoundFile(_url, _self);
  }, ["self", "url"]),
  "{ :self :url |\n\t\t<primitive: return sc.arrayBufferToSoundFile(_url, _self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float32Array",
  "SoundFile",
  "SoundFile",
  [
    "interleavedData",
    "numberOfChannels",
    "numberOfFrames",
    "sampleRate",
    "urlOrNil",
  ],
  sl.annotateFunction(
    function (
      _interleavedData,
      _numberOfChannels,
      _numberOfFrames,
      _sampleRate,
      _urlOrNil,
    ) {
      /* Primitive */
      return new sc.SoundFile(
        _urlOrNil,
        _numberOfChannels,
        _numberOfFrames,
        _sampleRate,
        _interleavedData,
      );
    },
    [
      "interleavedData",
      "numberOfChannels",
      "numberOfFrames",
      "sampleRate",
      "urlOrNil",
    ],
  ),
  "{ :interleavedData :numberOfChannels :numberOfFrames :sampleRate :urlOrNil |\n\t\t<primitive: return new sc.SoundFile(_urlOrNil, _numberOfChannels, _numberOfFrames, _sampleRate, _interleavedData);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Url",
  "SoundFile",
  "SoundFile",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.fetchSoundFile(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.fetchSoundFile(_self);>\n\t}",
);
