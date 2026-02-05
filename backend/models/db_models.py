from sqlalchemy import Column, String, Integer, Float
from ..database import Base

class DBNode(Base):
    __tablename__ = "nodes"
    id = Column(String, primary_key=True, index=True)
    label = Column(String)
    x = Column(Float, default=0.0)
    y = Column(Float, default=0.0)

class DBEdge(Base):
    __tablename__ = "edges"
    source = Column(String, primary_key=True)
    target = Column(String, primary_key=True)
    weight = Column(Integer)
