_declareMethodList_3(["System"], "SubProcess", [[
  ["currentWorkingDirectory"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmcgKi8KCQlyZXR1cm4gaG9zdC5jdXJyZW50V29ya2luZ0RpcmVjdG9yeSgpOwoJCT4KCX0=",
  function (_unused) {
    return host.currentWorkingDirectory();
  },
], [
  ["currentWorkingDirectory"],
  ["unused", "aPath"],
  "eyA6dW51c2VkIDphUGF0aCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMiA9IF9hUGF0aDsKCQlob3N0LmNoYW5nZUN1cnJlbnRXb3JraW5nRGlyZWN0b3J5KHAyKTsKCQk+CgkJYVBhdGgKCX0=",
  function (_unused, _aPath) {
    const p2 = _aPath;
    host.changeCurrentWorkingDirectory(p2);
    return _aPath;
  },
], [
  ["environmentVariable"],
  ["unused", "name"],
  "eyA6dW51c2VkIDpuYW1lIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtLCBTdHJpbmcpIC0+IFN0cmluZ3xOaWwgKi8KCQljb25zdCBwMiA9IF9uYW1lOwoJCXJldHVybiBob3N0LmVudmlyb25tZW50VmFyaWFibGVHZXQocDIpOwoJCT4KCX0=",
  function (_unused, _name) {
    const p2 = _name;
    return host.environmentVariableGet(p2);
  },
], [
  ["environmentVariableInPlace"],
  ["unused", "name", "aString"],
  "eyA6dW51c2VkIDpuYW1lIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX25hbWU7CgkJY29uc3QgcDMgPSBfYVN0cmluZzsKCQlyZXR1cm4gaG9zdC5lbnZpcm9ubWVudFZhcmlhYmxlU2V0KHAyLCBwMyk7CgkJPgoJfQ==",
  function (_unused, _name, _aString) {
    const p2 = _name;
    const p3 = _aString;
    return host.environmentVariableSet(p2, p3);
  },
], [
  ["environmentVariables"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBSZWNvcmQgKi8KCQlyZXR1cm4gaG9zdC5lbnZpcm9ubWVudFZhcmlhYmxlcygpOwoJCT4KCX0=",
  function (_unused) {
    return host.environmentVariables();
  },
], [
  ["exit"],
  ["unused", "exitCode"],
  "eyA6dW51c2VkIDpleGl0Q29kZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgSW50ZWdlcikgLT4gTmlsICovCgkJY29uc3QgcDIgPSBfZXhpdENvZGU7CgkJaG9zdC5leGl0KE51bWJlcihwMikpOwoJCT4KCQluaWwKCX0=",
  function (_unused, _exitCode) {
    const p2 = _exitCode;
    host.exit(Number(p2));
    return null;
  },
], [
  ["hostName"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmcgKi8KCQlyZXR1cm4gaG9zdC5ob3N0TmFtZSgpOwoJCT4KCX0=",
  function (_unused) {
    return host.hostName();
  },
], [
  ["instructionSetArchitecture"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmcgKi8KCQlyZXR1cm4gaG9zdC5pbnN0cnVjdGlvblNldEFyY2hpdGVjdHVyZSgpOwoJCT4KCX0=",
  function (_unused) {
    return host.instructionSetArchitecture();
  },
], [
  ["operatingSystem"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmcgKi8KCQlyZXR1cm4gaG9zdC5vcGVyYXRpbmdTeXN0ZW0oKTsKCQk+Cgl9",
  function (_unused) {
    return host.operatingSystem();
  },
], [
  ["scriptArguments"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBTdHJpbmdbXSAqLwoJCXJldHVybiBEZW5vLmFyZ3M7CgkJPgoJfQ==",
  function (_unused) {
    return Deno.args;
  },
], [
  ["systemCommand"],
  ["self", "commandName", "arguments"],
  "eyA6c2VsZiA6Y29tbWFuZE5hbWUgU3RyaW5nIDphcmd1bWVudHMgTGlzdCB8CgkJc2VsZi51bmNoZWNrZWRTeXN0ZW1Db21tYW5kKGNvbW1hbmROYW1lLCBhcmd1bWVudHMpCgl9",
  function (_self, _commandName, _arguments) {
    _commandName = _String_1(_commandName);
    _arguments = _List_1(_arguments);
    return _uncheckedSystemCommand_3(_self, _commandName, _arguments);
  },
], [
  ["uncheckedSystemCommand"],
  ["unused", "commandName", "arguments"],
  "eyA6dW51c2VkIDpjb21tYW5kTmFtZSA6YXJndW1lbnRzIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBSZWNvcmQgKi8KCQljb25zdCBwMiA9IF9jb21tYW5kTmFtZTsKCQljb25zdCBwMyA9IF9hcmd1bWVudHM7CgkJcmV0dXJuIGhvc3Quc3lzdGVtQ29tbWFuZChwMiwgcDMpOwoJCT4KCX0=",
  function (_unused, _commandName, _arguments) {
    const p2 = _commandName;
    const p3 = _arguments;
    return host.systemCommand(p2, p3);
  },
]]);
