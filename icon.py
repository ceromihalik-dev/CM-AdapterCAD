# Windows application mark, orange elbow on graphite
import math,struct,zlib
def chunk(k,b):
 return struct.pack('>I',len(b))+k+b+struct.pack('>I',zlib.crc32(k+b))
def pixel(x,y):
 if math.hypot(max(abs(x-32)-19,0),max(abs(y-32)-19,0))>13:return bytes(4)
 r=math.hypot(x-38,y-37)
 stroke=(x<=38 and y<=37 and 10<=r<=26) or (38<x<=54 and 11<=y<=27) or (11<x<=28 and 37<y<=54)
 if 9<=x<=30 and 47<=y<=51 or 47<=x<=51 and 8<=y<=30:return bytes.fromhex('ffe3baff')
 return bytes.fromhex('ffac55ff' if stroke else '20242aff')
def image(n):
 data=b''.join(b'\x00'+b''.join(pixel(64*x/n,64*y/n) for x in range(n)) for y in range(n))
 return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(data))+chunk(b'IEND',b'')
sizes=[16,24,32,48,64,128,256]
ico=struct.pack('<HHH',0,1,len(sizes));images=b''
for n in sizes:
 b=image(n)
 ico+=struct.pack('<BBBBHHII',n%256,n%256,0,0,1,32,len(b),6+16*len(sizes)+len(images))
 images+=b
open('adapter.ico','wb').write(ico+images)
